// 3.45 and 3.46 · Delaware, a strip of coast no wider than a quay, and on it a skyscraper for every big company, as thin as a playing card.
// A gust from the sea shows what they are made of. The last one stays blank, and a pencil draws a new kind on it.
import {
  art, bk, blob, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, personF, plate, prng,
  rgba, s2, scaled, sh, W, widthOf, withUnit,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, handPath, POSE } from '../../../../bausatz/hands.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { growing } from './s3_grow.mjs';
import { clipped, type } from './s3_teile.mjs';

// ── where everything stands, in px of the picture at size 1 ──
const LAND = { left: 176, right: 1858, y: 772, wall: 98 };
const SEA = 602; // the horizon
/** The front row: eleven places. The last one is for the new kind */
const SLOT = { first: 262, pitch: 148, wide: 140, count: 11 };
/** The middle of place i of the front row, 0 to 10, px */
export const slotX = (i) => SLOT.first + SLOT.pitch * i;
const HEIGHTS = [268, 300, 286, 262, 306, 284, 300, 276, 306, 268, 300];
const LETTERS = ['', 'O', 'N', '', 'P', 'A', 'P', 'E', 'R', '', ''];
/** The tower from the laboratory, one of many now. As a print it shows this piece of the old picture: left, top, and so many times smaller */
const OURS = { x: 880, y: 752, w: 140, h: 560 };
const PRINT = { x: 525, y: 26, k: OURS.w / 350 };
/** The last sheet: its left upper corner */
export const SHEET = { x: slotX(10) - SLOT.wide / 2, y: LAND.y - HEIGHTS[10], w: SLOT.wide, h: HEIGHTS[10] };
/** Close to the last sheet: so many times as big, round this point */
const NEAR = { z: 2.7, x: 2102, y: 667 };

/** When what happens in 3.45 and 3.46 */
export function delawarePlan(s) {
  const a = s.r('3.45');
  const b = s.r('3.46');
  const paper = s.T.G('paper', 0, a);
  const machine = s.T.G('machine', 0, b);
  return { a, name: s.T.G('delaware', 0, a), gust: paper - 0.78, paper, b, calm: b - 0.02, near: [b - 0.42, b + 0.62], write: s.T.G('draft', 0, b) - 0.12, machine, person: s.T.G('person', 0, b), end: s.r('3.47') };
}

// ── cards ──
const WALLS = [['#8878cc', '#ffd9d2', '#352a80'], ['#3c8c9e', '#d6fbe4', '#154560'], ['#5473cc', '#ffe0da', '#20347f'], ['#b98fc4', '#fff0e2', '#523a78'], ['#d2a05c', '#fff4cc', '#74452e'], ['#6457ac', '#ffcfd0', '#281f60']];
const COATS = [['#31407e', '#ffd2b0', '#131a4c'], ['#4a3a78', '#ffd2c0', '#1c1444'], ['#2c5c70', '#ffe0b8', '#0f2c40'], ['#5a4260', '#ffd8c0', '#22163a']];
const HAIR = ['short', 'bun', 'bob', 'short', 'curl'];
/** The floor of the boss: window from (17, 20), 106 × 46. He sits behind his desk. look −1 … 1 = where he looks, lamp 0..1 */
function chiefFloor(c, i, { look = 0, lamp = 0, t = 0 } = {}) {
  clipped(c, (q) => q.roundRect(17, 20, 106, 46, 4), (q) => {
    form(q, (p) => p.rect(17, 20, 106, 46), '#ffc873', sh(0, 74, 0, 24, '#ee8f50', 0.85), sh(17, 0, 60, 0, '#d27a58', 0.6), orb(92, 26, 50, '#fff6cf', 0.55 + 0.45 * lamp));
    form(q, (p) => p.rect(24, 27, 26, 18), '#b86a5c', sh(22, 48, 40, 26, '#7c3f58', 0.7)); // a picture on his wall
    const coat = COATS[i % COATS.length];
    personF(q, 72, 121, 96, { t, look: dress(coat, ['light', 'tan', 'brown', 'deep'][i % 4], { hair: ['#2a1c28', '#1a1230', '#3a2430', '#120e26'][i % 4] }), hair: HAIR[i % HAIR.length], arms: 'none', turn: look, l: 0.2, r: 1 });
    form(q, [[69.6, 47], [74.4, 47], [75, 58], [72, 62], [69, 58]], '#efe6ff', sh(76, 0, 70, 0, '#a99ad8', 0.6)); // shirt and tie
    form(q, [[71, 47], [73, 47], [74, 56], [72, 60], [70, 56]], coat[2]);
    form(q, (p) => p.rect(17, 57, 106, 10), '#6a3a5a', sh(0, 68, 0, 58, '#351a44', 0.8), sh(0, 55, 0, 60, '#ffb98a', 0.8));
    form(q, limb([[104, 57], [104, 47], [99, 42]], [0.9, 0.9, 0.9]), '#3a2350');
    form(q, [[93, 45], [103, 38], [105, 41], [99, 48]], '#ffe9a8');
  });
  form(c, (q) => { q.rect(17, 20, 2, 46); q.rect(121, 20, 2, 46); q.rect(17, 65, 106, 2.4); q.rect(17, 19, 106, 2); }, rgba('#1d1650', 0.55));
}
/** The front of card i, painted once. far 0..1 = how much evening lies in front of it, chief: false leaves the boss away */
const face = (key, h, kind, { density = 1.3, far = 0, chief = true } = {}) => art(`delaware face ${key} ${density} ${chief}`, SLOT.wide, h, (c) => {
  const w = SLOT.wide;
  const [wall, lit, dark] = WALLS[kind % WALLS.length];
  form(c, (q) => q.roundRect(0, 0, w, h + 30, 13), '#efe4f6', sh(-20, 0, 90, 0, '#9a88cc', 0.75), sh(0, h + 60, 0, h * 0.5, '#8a78c0', 0.6), sh(w + 6, 0, w - 30, 0, '#fff8ea', 0.9));
  clipped(c, (q) => q.roundRect(8, 8, w - 16, h + 30, 8), (q) => {
    form(q, (p) => p.rect(8, 8, w - 16, h), wall, sh(-10, h * 0.7, w * 0.75, h * 0.2, dark, 0.85), sh(0, h + 70, 0, h * 0.3, dark, 0.85), sh(w + 4, 0, w - 44, 0, lit, 0.75));
    if (chief) chiefFloor(q, kind);
    form(q, (p) => p.rect(8, 70, w - 16, 5), rgba(dark, 0.7), sh(w, 0, 30, 0, lit, 0.5));
    const random = prng(900 + kind * 13 + Math.round(h));
    for (let y = 84; y < h - 34; y += 21) {
      for (let x = 0; x < 4; x++) {
        const what = random();
        const [colour, below] = what < 0.5 ? ['#ffd884', '#f09a56'] : what < 0.62 ? ['#a8ecff', '#3f9fd0'] : [dark, '#17124a'];
        form(q, (p) => p.rect(18 + x * 27.4, y, 20, 13), colour, sh(0, y + 17, 0, y + 1, below, 0.75));
      }
    }
    form(q, (p) => p.roundRect(w / 2 - 15, h - 28, 30, 32, [15, 15, 0, 0]), '#ffd884', sh(0, h + 4, 0, h - 26, '#e88a50', 0.8));
    form(q, (p) => p.rect(w / 2 - 1, h - 28, 2, 30), rgba(dark, 0.8));
  });
  if (far > 0) {
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = rgba('#7a5aa8', 0.5 * far);
    c.fillRect(0, 0, w, h);
  }
}, density);
/** The back of a card: paper, and on some of them one letter */
const paper = (key, h, letter = '', { density = 1.3, far = 0 } = {}) => art(`delaware paper ${key} ${letter} ${density}`, SLOT.wide, h, (c) => {
  const w = SLOT.wide;
  form(c, (q) => q.roundRect(0, 0, w, h + 30, 13), '#f6ecdc', sh(-34, h * 0.6, 84, h * 0.3, '#b9a2d0', 0.8), sh(0, h + 60, 0, h * 0.55, '#b49cc8', 0.6), sh(w + 8, 0, w - 46, 0, '#fffdf4', 0.95));
  for (let y = 34; y < h; y += 17) form(c, (q) => q.rect(0, y, w, 1.1), rgba('#8f7fc4', 0.28));
  if (letter) type(c, letter, w / 2, h - 62, { size: 164, align: 'center', color: '#251c66' });
  if (far > 0) { // the rows behind step back into the evening
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = rgba('#5f479a', 0.6 * far);
    c.fillRect(0, 0, w, h);
  }
}, density);
/** The tower from the laboratory, printed on a card */
const ours = (s) => art('delaware ours', OURS.w, OURS.h, (c) => {
  const { w, h } = OURS;
  const old = timesOf(s, '3.42', '3.43');
  clipped(c, (q) => q.roundRect(0, 0, w, h + 30, 13), (q) => {
    q.save();
    q.scale(PRINT.k, PRINT.k);
    q.translate(-PRINT.x, -PRINT.y);
    withUnit(PRINT.k, () => growing(q, s.r('3.45') + 0.9, old, { you: false, tag: false }));
    q.restore();
  });
  margin(c, w, h, 1);
}, 1.6);
/** The light margin of a card with round corners */
function margin(c, w, h, k) {
  c.beginPath();
  c.roundRect(3.5 * k, 3.5 * k, w - 7 * k, h + 40, 10 * k);
  c.lineWidth = 7 * k;
  c.strokeStyle = '#f3e9f4';
  c.stroke();
}

/**
 * A card in the wind, drawn in slices: it stands at (x, y), w × h px. turn(v) = angle round its upright axis at the height v 0..1 (half a turn = we see its back), lean(v) = px to the right
 */
function flap(ctx, front, back, x, y, w, h, turn, lean, slices) {
  const dh = h / slices;
  const place = (v) => { // left and right edge at the height v, and how much of its front we see
    const flat = Math.cos(turn(v));
    const wide = Math.max(2.4, w * Math.abs(flat));
    return { flat, left: x + lean(v) - wide / 2, right: x + lean(v) + wide / 2 };
  };
  const line = Array.from({ length: slices + 1 }, (_, i) => place(i / slices));
  const at = (i) => y - i * dh;
  ctx.save();
  ctx.beginPath();
  line.forEach((spot, i) => (i ? ctx.lineTo(spot.left, at(i)) : ctx.moveTo(spot.left, at(0))));
  for (let i = slices; i >= 0; i--) ctx.lineTo(line[i].right, at(i));
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < slices; i++) {
    const { flat } = place((i + 0.5) / slices);
    const picture = flat >= 0 ? front : back;
    const [left, right, top] = [Math.min(line[i].left, line[i + 1].left), Math.max(line[i].right, line[i + 1].right), at(i + 1)];
    ctx.drawImage(picture, 0, picture.height * (1 - (i + 1) / slices), picture.width, picture.height / slices, left, top, right - left, dh + 0.7);
    const edge = 1 - Math.abs(flat);
    if (edge < 0.012) continue;
    const down = h - (i + 0.5) * dh; // from its upper edge
    const inset = down < 13 ? (13 - Math.sqrt(169 - (13 - down) ** 2)) * Math.abs(flat) : 0;
    ctx.fillStyle = rgba('#1c1250', Math.min(0.5, 0.75 * edge));
    ctx.fillRect(left + inset, top, right - left - 2 * inset, dh + 0.7);
  }
  ctx.restore();
  // the edge that catches the light: this is all its thickness
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#fff8ea';
  ctx.beginPath();
  let drawn = false;
  for (let i = 0; i <= slices && at(i) > y - h + 12; i++) {
    const seen = 1 - Math.abs(line[i].flat) > 0.02;
    if (seen && drawn) ctx.lineTo(line[i].right, at(i));
    else if (seen) ctx.moveTo(line[i].right, at(i));
    drawn = seen;
  }
  ctx.stroke();
}
/** The wind at the place x: how far every card has turned, how far it leans */
function wind(t, x, plan, stays = false) {
  const share = (x - 200) / 1640;
  const from = plan.gust + 0.52 * share;
  const calm = plan.calm + 0.3 * (1 - share);
  const strong = smooth(from - 0.24, from + 0.16, t) * (1 - 0.55 * smooth(from + 0.6, from + 1.3, t)) * (1 - smooth(calm + 0.2, calm + 0.8, t));
  const push = strong * 30;
  const turn = (v) => {
    const over = Math.PI * s2(lin(from + 0.13 * v, from + 0.13 * v + 0.44, t));
    const again = stays ? 0 : Math.PI * s2(lin(calm + 0.13 * v, calm + 0.13 * v + 0.44, t));
    return over + again + strong * v * 0.2 * Math.sin(t * 9.5 + x * 0.011 - v * 3.2);
  };
  const lean = (v) => v * v * (push + strong * 7 * Math.sin(t * 8.3 + x * 0.013 - v * 2.6));
  return { still: strong < 0.004 && (t < from || stays || t > calm + 0.6), turn, lean };
}

/** The three rows behind, from the back: x, y of the foot, height, kind, row */
const CITY = memo('delaware city', () => {
  const random = prng(451);
  const list = [];
  for (const [row, count, y, high] of [[3, 14, 744, 560], [2, 13, OURS.y, 500], [1, 12, 762, 402]]) {
    for (let i = 0; i < count; i++) {
      const x = mix(LAND.left + 92, LAND.right - 100, (i + 0.5) / count) + (random() - 0.5) * 26;
      const roof = 1 - 0.42 * ((x - 1000) / 860) ** 2;
      const near = Math.abs(x - OURS.x);
      if (row === 2 && near < 116) continue; // here stands ours
      if (row === 1 && near < 128) continue; // and nobody hides it
      list.push({ x, y, h: Math.round(high * roof * (0.86 + 0.26 * random())), kind: Math.floor(random() * 6), row, id: `${row}-${i}` });
    }
    if (row === 2) list.push({ ...OURS, row, ours: true, id: 'ours' });
  }
  return list;
});

// ── the coast ──
const sky = () => memo('delaware sky', () => plate(W + 240, SEA + 100, (x, y) => { // it goes on a little behind the horizon
  const up = Math.max(0, SEA + 60 - y) / 640;
  const side = Math.abs(x - 1500) / 1500;
  return clamp(1 - (up * (0.98 + 0.55 * side)) ** 0.72);
}, [[0, '#101148'], [0.24, '#1d1d6e'], [0.5, '#43328c'], [0.72, '#8c4a90'], [0.87, '#df7d7c'], [1, '#ffc58c']], { grain: 0.18, step: 6, seed: 452 }));
const sea = () => memo('delaware sea', () => plate(W + 240, H + 120 - SEA, (x, y) => clamp((y / 470) ** 0.55 + 0.12 * Math.abs(x - 1400) / 1400), [[0, '#ffba88'], [0.12, '#c76f8e'], [0.32, '#5c4192'], [0.6, '#282672'], [1, '#12134a']], { grain: 0.16, step: 5, seed: 453 }));
/** The lighthouse at the end of the strip, 260 × 1000, its lamp at (130, 128) */
const lighthouse = () => art('delaware lighthouse', 260, 1000, (c) => {
  const half = (y) => mix(50, 86, (y - 190) / 810);
  const ring = (from, to, colour, dark) => form(c, [[130 - half(from), from], [130 + half(from), from], [130 + half(to), to], [130 - half(to), to]], colour, sh(20, 0, 150, 0, dark, 0.9), sh(230, 0, 176, 0, '#ffd9c0', 0.9));
  ring(190, 1000, '#cbbce6', '#54449a');
  for (const [from, to] of [[300, 430], [570, 710], [860, 1000]]) ring(from, to, '#3f4fae', '#171a5c');
  form(c, (q) => q.roundRect(56, 172, 148, 24, 7), '#8573c4', sh(40, 0, 150, 0, '#2d2370', 0.9), sh(216, 0, 170, 0, '#ffd9c0', 0.9));
  for (let i = 0; i < 8; i++) form(c, (q) => q.rect(62 + i * 19, 146, 3, 28), '#54449a');
  form(c, (q) => q.rect(58, 142, 144, 5), '#8573c4');
  form(c, (q) => q.rect(92, 84, 76, 90), '#ffdf92', sh(86, 0, 130, 0, '#f0a35a', 0.6), orb(130, 128, 44, '#ffffff', 0.9));
  for (const x of [92, 116, 141, 165]) form(c, (q) => q.rect(x, 84, 4, 90), '#2f2874');
  form(c, (q) => blob(q, [[78, 86, 1], [92, 58], [130, 34], [168, 58], [182, 86, 1]], {}), '#3f4fae', sh(70, 0, 140, 0, '#171a5c', 0.9), sh(190, 60, 156, 60, '#ffd9c0', 0.9));
  form(c, (q) => { q.rect(128, 10, 4, 28); q.arc(130, 10, 6, 0, 7); }, '#2f2874');
  for (const y of [500, 790]) form(c, (q) => q.roundRect(118, y - 22, 24, 40, [12, 12, 0, 0]), '#ffd27c', sh(0, y + 20, 0, y - 20, '#c96a4e', 0.7));
}, 1);
const beamOfLight = () => art('delaware beam', 1500, 380, (c) => c.drawImage(plate(1500, 380, (x, y) => clamp(Math.exp(-(((y - 190) / (12 + 0.105 * x)) ** 2)) * (1 - x / 1500) ** 0.7), [[0, '#ffe9bf', 0], [0.25, '#ffe9bf', 0.12], [1, '#fff6dc', 0.8]], { grain: 0.3, step: 5, seed: 454 }), 0, 0), 1);
/** The quay with the name of the state */
const quay = () => art('delaware quay', LAND.right - LAND.left + 40, 150, (c) => {
  c.translate(20 - LAND.left, 20 - LAND.y);
  const { left, right, y, wall } = LAND;
  const front = (q) => blob(q, [[left - 12, y + 4], [left + 30, y - 7], [left + 90, y - 5, 1], [right - 90, y - 5, 1], [right - 30, y - 7], [right + 12, y + 4], [right + 4, y + wall, 1], [left - 4, y + wall, 1]], {});
  form(c, front, '#5a4aa0', sh(0, y + wall + 30, 0, y + 16, '#231c62', 0.9), sh(left - 40, 0, left + 700, 0, '#2f2670', 0.6), sh(right + 30, 0, right - 260, 0, '#f0a08e', 0.7));
  const random = prng(455);
  for (let row = 0; row < 4; row++) for (let x = left + 10 + 40 * (row % 2); x < right - 20; x += 66 + 30 * random()) form(c, (q) => q.rect(x, y + 14 + row * 22, 2, 20), rgba('#1b1552', 0.35));
  for (let row = 0; row < 4; row++) form(c, (q) => q.rect(left + 6, y + 13 + row * 22, right - left - 12, 1.6), rgba('#1b1552', 0.35));
  form(c, (q) => q.roundRect(left - 8, y - 6, right - left + 16, 13, 6), '#f1c79c', sh(left, 0, left + 900, 0, '#a779a8', 0.7), sh(0, y - 8, 0, y - 1, '#fff1cf', 0.9));
}, 1);

/** The gold and rose streaks on the water in front of the quay */
function glitter(ctx, t, bright) {
  const random = prng(456);
  for (let i = 0; i < 190; i++) {
    const [x, deep, wide, phase] = [mix(LAND.left - 10, LAND.right + 10, random()), random() ** 1.4, 24 + 52 * random(), 7 * random()];
    const y = LAND.y + LAND.wall + 12 + deep * 190;
    const shine = (0.35 + 0.65 * Math.sin(t * 1.7 + phase) ** 2) * (1 - 0.75 * deep);
    ctx.fillStyle = rgba(random() < 0.7 ? '#ffcf86' : '#ff9f8c', Math.round(12 * shine * mix(0.5, 0.8, bright)) / 12);
    ctx.beginPath();
    ctx.ellipse(x + 8 * Math.sin(t * 0.9 + phase), y, wide * (0.4 + deep), 1.4 + 2.6 * deep, 0, 0, 7);
    ctx.fill();
  }
}

// ── the picture ──
/** Size of the camera, and the point round which it is this big */
function camera(t, plan) {
  const near = smooth(...plan.near, t);
  const z = Math.exp(Math.log(NEAR.z) * near);
  const pull = 1.05 - 0.05 * smooth(plan.a - 0.5, plan.gust, t);
  return { near, z: z * mix(pull, 1 + 0.03 * lin(plan.near[1], plan.end, t), near), aside: 215 * smooth(plan.machine - 0.5, plan.machine + 0.7, t) };
}
/** Where a point of the coast is on the screen, and how big */
export function onScreen([x, y], t, plan) {
  const { near, z, aside } = camera(t, plan);
  const [px, py] = [mix(960, NEAR.x, clamp(near * 40)), mix(620, NEAR.y, clamp(near * 40))];
  return [px + (x - px) * z + aside, py + (y - py) * z, z];
}
/**
 * 3.45 and 3.46. For the passages: show.rise(x, row) 0..1 = how high the cards have grown, show.ours false = without the tower from the laboratory,
 * show.between(ctx) is drawn where that tower stands, show.sheet false = without the last card, show.hand false = without hand and pencil,
 * show.behindTheQuay(ctx) is drawn before quay and lamps, in px of the screen
 */
export function delaware(ctx, t, s, show = {}) {
  const plan = delawarePlan(s);
  const { near, z, aside } = camera(t, plan);
  const rise = show.rise ?? (() => 1);
  const close = near > 0.45;
  ctx.save();
  // from the wide view the size changes round the middle, on the way to the sheet round a point beside it
  const [px, py] = [mix(960, NEAR.x, clamp(near * 40)), mix(620, NEAR.y, clamp(near * 40))];
  ctx.translate(px + aside, py);
  ctx.scale(z, z);
  ctx.translate(-px, -py);
  withUnit(z, () => {
    ctx.drawImage(sky(), -120, -60);
    for (const [x, y, wide, high, a] of [[1240, 190, 420, 15, 0.5], [1560, 262, 520, 17, 0.62], [420, 330, 460, 13, 0.4], [820, 96, 360, 11, 0.32], [1720, 420, 420, 12, 0.7]]) {
      const drift = 8 * Math.sin(t * 0.1 + x);
      form(ctx, limb([[x - wide / 2 + drift, y], [x - wide * 0.14 + drift, y - high * 0.6], [x + wide * 0.2 + drift, y + 2], [x + wide / 2 + drift, y - 3]], [2, high, high * 0.8, 2]), rgba('#ff9f98', a), sh(0, y - high, 0, y + high * 0.4, '#6a4a9c', 0.75));
    }
    ctx.drawImage(sea(), -120, SEA);
    halo(ctx, 1500, SEA + 6, 700, '#ffb070', 0.42, { flat: 0.3, grain: 0.4 });
    // the lighthouse stands at its left end, its light goes round
    const round = t * 0.9 + 1.2;
    const away = Math.cos(round);
    if (z < 2.2) {
      scaled(ctx, 96, 208, 1, (c) => {
        c.globalCompositeOperation = 'screen';
        c.globalAlpha *= 0.8 * clamp(0.35 + away);
        c.scale(Math.max(0.02, Math.abs(away)), 1);
        if (away > 0) c.drawImage(beamOfLight(), 0, -190);
      }, 0.05);
    }
    // the city
    const draw = (card, front, back) => {
      const up = clamp(rise(card.x, card.row), 0, 1.2);
      if (up <= 0.01) return;
      const w = SLOT.wide;
      const high = card.h * up;
      const { still, turn, lean } = wind(t, card.x, plan, card.stays);
      if (still) ctx.drawImage(card.stays && t > plan.paper ? back() : front(), card.x - w / 2, card.y - high, w, high);
      else flap(ctx, front(), back(), card.x, card.y, w, high, turn, lean, Math.round((high * z) / (card.row ? 13 : 9)));
    };
    const visible = (x) => (x - px) * z + px + aside > -120 * z && (x - px) * z + px + aside < W + 120 * z;
    const density = close ? 2.7 : 1.3;
    for (const row of [3, 2, 1]) {
      for (const card of CITY) {
        if (card.row !== row || !visible(card.x)) continue;
        if (card.ours) {
          if (show.between) show.between(ctx);
          else if (show.ours !== false) draw(card, () => ours(s), () => paper('far', OURS.h, '', { far: 0.45, density: 1 }));
          continue;
        }
        draw(card, () => face(card.id, card.h, card.kind, { far: row / 3, density: close ? 1.9 : 1.1 }), () => paper(`back ${card.id}`, card.h, '', { far: row / 3, density: 1 }));
      }
    }
    gusts(ctx, t, plan);
    for (let i = 0; i < SLOT.count; i++) {
      if (!visible(slotX(i)) || (i === 10 && show.sheet === false)) continue;
      const chief = !(close && i > 6);
      draw({ x: slotX(i), y: LAND.y, h: HEIGHTS[i], row: 0, stays: i === 10 }, () => face(`front ${i}`, HEIGHTS[i], (i * 5 + 1) % 6, { density, chief }), () => paper(`front ${i}`, HEIGHTS[i], LETTERS[i], { density }));
      if (!chief && i < 10 && wind(t, slotX(i), plan).still) {
        ctx.save();
        ctx.translate(slotX(i) - SLOT.wide / 2, LAND.y - HEIGHTS[i]);
        chiefFloor(ctx, (i * 5 + 1) % 6, { t, look: 0.7 * smooth(plan.person - 0.25, plan.person + 0.15, t), lamp: smooth(plan.person - 0.1, plan.person + 0.15, t) });
        ctx.restore();
      }
    }
    if (show.behindTheQuay) {
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(1 / z, 1 / z);
      ctx.translate(-px - aside, -py);
      withUnit(1 / z, () => show.behindTheQuay(ctx));
      ctx.restore();
    }
    if (show.sheet !== false) drawn(ctx, t, plan);
    // the quay, its lamps, the name
    ctx.drawImage(quay(), LAND.left - 20, LAND.y - 20);
    for (let i = 0; i <= 22; i++) {
      const x = LAND.left + 12 + i * 74;
      form(ctx, (c) => c.rect(x - 1.2, LAND.y - 30, 2.4, 26), '#2a2068');
      form(ctx, circlePts(x, LAND.y - 32, 4.6, 12), P.g0);
      halo(ctx, x, LAND.y - 30, 32, '#ffcf7a', 0.8, { grain: 0 });
    }
    const read = 1 - smooth(0.2, 0.8, near); // close to the sheet nobody needs it any more, and the subtitles lie there
    if (read > 0) {
      const word = { size: 82, font: 'sans', weight: 800, sp: 74, a: read };
      const wide = [...'DELAWARE'].map((letter) => widthOf(ctx, letter, word));
      let x = 1017 - wide.reduce((sum, one) => sum + one, -word.sp) / 2;
      [...'DELAWARE'].forEach((letter, i) => { // they light up one after the other, like a string of lamps
        const on = smooth(plan.name - 0.32 + 0.05 * i, plan.name - 0.07 + 0.05 * i, t);
        type(ctx, letter, x, LAND.y + 82, { ...word, color: mixHex('#9384cc', '#fff0cc', on) });
        x += wide[i];
      });
      const lit = smooth(plan.name - 0.3, plan.name + 0.3, t);
      if (lit > 0) halo(ctx, mix(LAND.left, 1017, lit), LAND.y + 52, 60 + 760 * lit, '#ffcf8a', 0.36 * lit * read, { flat: 0.12, grain: 0.3 });
    }
    // water in front of it
    const foam = Array.from({ length: 41 }, (_, i) => [mix(LAND.left - 26, LAND.right + 26, i / 40), LAND.y + LAND.wall + 3 + 3.4 * Math.sin(i * 1.7 + t * 2.1)]);
    form(ctx, limb(foam, foam.map((_, i) => 3 + 2.4 * Math.abs(Math.sin(i * 0.9 + t * 1.3)))), rgba('#ffe9e2', 0.85));
    if (z < 2.2) glitter(ctx, t, smooth(plan.gust + 0.2, plan.paper, t) * (1 - near));
    if (z < 2.2) ctx.drawImage(lighthouse(), -34, 80);
    if (z < 2.2) halo(ctx, 96, 208, 170 + 120 * clamp(-away), '#fff0c0', 0.9, { grain: 0.3 });
    if (show.sheet !== false && show.hand !== false) drawingHand(ctx, t, plan);
  });
  ctx.restore();
}
/** The gust itself: long streaks of spray that run over the water and between the cards */
function gusts(ctx, t, plan) {
  const random = prng(457);
  for (let i = 0; i < 9; i++) {
    const [start, y, long, high] = [plan.gust - 0.5 + 0.75 * random(), mix(330, 740, random()), 240 + 260 * random(), 16 + 22 * random()];
    const u = (t - start) / 0.95;
    if (u <= 0 || u >= 1) continue;
    const x = -320 + 2700 * u;
    const line = Array.from({ length: 9 }, (_, j) => [x - long * (1 - j / 8), y - high * Math.sin((j / 8) * Math.PI * 1.5 + i)]);
    form(ctx, limb(line, [0.5, 1.2, 2, 2.6, 3, 3, 2.6, 2, 0.8]), rgba('#fff4ee', 0.55 * Math.sin(Math.PI * u)));
  }
}

// ── the pencil ──
const INK = '#2a2a86';
/** The part of a line up to the share u of its length, and its end */
function upTo(points, u) {
  const long = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  let rest = clamp(u) * long.reduce((sum, value) => sum + value, 0);
  const done = [points[0]];
  for (let i = 0; i < long.length; i++) {
    if (rest >= long[i]) {
      done.push(points[i + 1]);
      rest -= long[i];
    } else {
      done.push([mix(points[i][0], points[i + 1][0], rest / long[i]), mix(points[i][1], points[i + 1][1], rest / long[i])]);
      break;
    }
  }
  return done;
}
function dashed(ctx, points, { width = 1.9, dash = [8, 4.6], colour = INK } = {}) {
  if (points.length < 2) return;
  ctx.save();
  ctx.setLineDash(dash);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [shift, thick, a] of [[0, width, 0.95], [0.9, width * 0.5, 0.35]]) { // a pencil never hits the same line twice
    ctx.strokeStyle = rgba(colour, a);
    ctx.lineWidth = thick;
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x + shift, y + shift) : ctx.moveTo(x + shift, y + shift)));
    ctx.stroke();
  }
  ctx.restore();
}
const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
/** What the pencil does, in units of the sheet (140 × 300): line = its way, from and to = seconds after it begins, kind */
const STROKES = memo('delaware strokes', () => {
  const hatch = (left, right, base, high, count) => Array.from({ length: 2 * count + 1 }, (_, i) => [mix(left, right, i / (2 * count)), i % 2 ? base - high : base]);
  const wide = SHEET.w;
  return [
    { kind: 'word', text: 'DRAFT', y: 131, line: hatch(17, 123, 131, 27, 11), from: 0, to: 0.52 },
    { kind: 'word', text: 'LAW', y: 172, line: hatch(31, 109, 172, 27, 8), from: 0.6, to: 0.98 },
    { kind: 'line', line: [[11, 298], [11, 24], [13.5, 15], [22, 11], [wide - 22, 11], [wide - 13.5, 15], [wide - 11, 24], [wide - 11, 298]], from: 1.06, to: 1.62 },
    { kind: 'line', line: [[wide - 11, 84], [11, 84]], from: 1.68, to: 1.78 },
    { kind: 'line', line: box(19, 20, 102, 56), from: 1.84, to: 2.06 },
    { kind: 'line', line: circlePts(70, 48, 24, 40).concat([[94, 48]]), from: 2.12, to: 2.42 },
    ...[0, 1, 2].map((i) => ({ kind: 'line', line: box(22 + i * 34, 192, 26, 20), from: 2.48 + i * 0.07, to: 2.55 + i * 0.07 })),
    ...[2, 1, 0].map((i, j) => ({ kind: 'line', line: box(22 + i * 34, 226, 26, 20), from: 2.69 + j * 0.07, to: 2.76 + j * 0.07 })),
    { kind: 'line', line: [[56, 298], [56, 266], [84, 266], [84, 298]], from: 2.92, to: 3.04 },
  ];
});
const HAND = 222; // px, of the coast
const LOOK = dress(['#262f72', '#ffb9a0', '#0f1240'], 'light', { hair: '#2a1c28' });
const GRIP = { side: 'right', yaw: 90, roll: -60, pitch: 0, pose: POSE.pinch3, lens: 6 };
const TIP = 640; // the point of the pencil, in units of the hand along it
/** Where the point of the pencil is on the sheet, and how far it is lifted 0..1 */
function pencilAt(t, plan) {
  const since = t - plan.write;
  const last = STROKES.at(-1);
  let place = [30, 118];
  let lifted = 0;
  for (let i = 0; i < STROKES.length; i++) {
    const stroke = STROKES[i];
    if (since >= stroke.from) {
      const u = lin(stroke.from, stroke.to, since);
      place = upTo(stroke.line, u).at(-1);
      lifted = 0;
      const next = STROKES[i + 1];
      if (u >= 1 && next && since < next.from) {
        const way = s2(lin(stroke.to, next.from, since));
        place = [mix(place[0], next.line[0][0], way), mix(place[1], next.line[0][1], way)];
        lifted = Math.sin(Math.PI * way);
      }
    }
  }
  if (since < 0) place = STROKES[0].line[0];
  const comes = 1 - smooth(-0.62, -0.02, since);
  const goes = smooth(last.to + 0.04, last.to + 0.72, since);
  return { place: [place[0] + 5 * lifted + 300 * comes + 330 * goes, place[1] - 5 * lifted - 60 * comes + 40 * goes], away: Math.max(comes, goes) };
}
/** The last sheet alone, its left upper corner at (0, 0), 140 × 300, with everything the pencil has drawn. blank true = only the paper */
export function lastSheet(ctx, t, s, blank = false) {
  ctx.drawImage(paper('front 10', SHEET.h, '', { density: 2.7 }), 0, 0, SHEET.w, SHEET.h);
  if (blank) return;
  ctx.save();
  ctx.translate(-SHEET.x, -SHEET.y);
  drawn(ctx, t, delawarePlan(s));
  ctx.restore();
}
/** What is on the sheet by now */
function drawn(ctx, t, plan) {
  const since = t - plan.write;
  if (since < -0.7) return;
  ctx.save();
  ctx.translate(SHEET.x, SHEET.y);
  // the machine sits on the floor of the boss as soon as it is called
  const on = bk(lin(plan.machine - 0.12, plan.machine + 0.2, t), 1.4);
  if (on > 0) {
    clipped(ctx, (c) => c.rect(20, 21, 100, 54), (c) => {
      form(c, (q) => q.rect(20, 21, 100, 54), rgba('#10225f', clamp(on)), sh(0, 80, 0, 30, '#0a1240', 0.9));
      halo(c, 70, 48, 62, P.c1, 0.6 * clamp(on), { grain: 0.4 });
      turbine(c, 70, 48, 25 * Math.max(0.05, on), { turn: spin(t, plan.machine - 0.2, 6, 0.9), blur: 0.4, lit: 1, glow: 0.35 });
    });
    clipped(ctx, (c) => { c.roundRect(0, 0, SHEET.w, SHEET.h, 13); c.rect(20, 75, 100, -54); }, (c) => form(c, (q) => q.rect(0, 0, SHEET.w, SHEET.h), null, orb(70, 60, 112, '#8fe0ff', 0.7 * clamp(on)))); // its light on the paper
  }
  for (const stroke of STROKES) {
    if (since <= stroke.from) break;
    const u = lin(stroke.from, stroke.to, since);
    if (stroke.kind === 'word') {
      const right = Math.max(...upTo(stroke.line, u).map(([x]) => x));
      const size = 41;
      const style = { size, align: 'center', color: INK };
      clipped(ctx, (c) => c.rect(0, stroke.y - 44, u >= 1 ? 140 : right + 1, 60), (c) => type(c, stroke.text, 70, stroke.y, style));
      if (u >= 1) continue;
    } else dashed(ctx, upTo(stroke.line, u));
  }
  ctx.restore();
}
/** The hand with the pencil that draws it */
function drawingHand(ctx, t, plan) {
  if (t < plan.write - 0.7) return;
  const { place, away } = pencilAt(t, plan);
  if (away >= 0.999) return;
  ctx.save();
  ctx.translate(SHEET.x, SHEET.y);
  const options = { ...GRIP, look: LOOK, bangle: ['#efe4f6', '#ffffff', '#9a88cc'], l: 0.25, r: 1, top: 0.3, t };
  const at = handAt(0, 0, HAND, options);
  const point = at.along(TIP);
  const [x, y] = [place[0] - point[0], place[1] - point[1]];
  options.elbow = [x + 330, y + 245];
  const way = (k) => { const [px, py] = at.along(k); return [x + px, y + py]; };
  // its shadow lies on the sheet and on the neighbour, to the left, because the last light comes from the right
  clipped(ctx, (c) => c.roundRect(0, 0, SHEET.w, SHEET.h, 13), (c) => {
    c.save();
    c.globalAlpha *= 0.42;
    c.translate(-15, 13);
    form(c, handPath(x, y, HAND, options), '#5a4796');
    form(c, limb([way(TIP - 60), way(-300)], [3.4, 3.4]), '#5a4796');
    c.restore();
  });
  hand(ctx, x, y, HAND, { ...options, only: 'behind' });
  pencil(ctx, way);
  hand(ctx, x, y, HAND, { ...options, only: 'before' });
  ctx.restore();
}
/** A pencil along way(k), k in units of the hand: its point at TIP */
function pencil(ctx, way) {
  const [tip, cone, end] = [way(TIP), way(TIP - 118), way(-760)];
  const long = Math.hypot(tip[0] - end[0], tip[1] - end[1]);
  ctx.save();
  ctx.translate(...tip);
  ctx.rotate(Math.atan2(end[1] - tip[1], end[0] - tip[0]));
  const from = Math.hypot(tip[0] - cone[0], tip[1] - cone[1]);
  const r = 6.6;
  form(ctx, (q) => q.rect(from, -r, long - from, 2 * r), '#2f7fd6', sh(0, r + 2, 0, -1, '#143c8e', 0.9), sh(0, -r - 1, 0, -r * 0.3, '#bfe6ff', 0.85));
  form(ctx, (q) => q.rect(from, -r * 0.36, long - from, r * 0.72), rgba('#1c55ac', 0.5));
  form(ctx, [[from + 3, -r], [from, -r * 0.5], [from + 3, 0], [from, r * 0.5], [from + 3, r], [6, 1.6], [6, -1.6]], '#f2cfa2', sh(0, r, 0, -r * 0.4, '#b97a5a', 0.85));
  form(ctx, [[0, 0], [7.6, -1.9], [7.6, 1.9]], '#1d1c4c');
  form(ctx, (q) => q.rect(long - 15, -r - 0.6, 11, 2 * r + 1.2), P.g2, sh(0, r + 1, 0, -2, '#8a4d1e', 0.9), sh(0, -r - 2, 0, -r * 0.3, '#fff6d8', 0.9));
  form(ctx, (q) => q.roundRect(long - 5, -r, 15, 2 * r, [0, 6, 6, 0]), '#e6a6bc', sh(0, r, 0, -2, '#8d5a90', 0.85));
  ctx.restore();
}

// ── 3.44 → 3.45 ──
/** The hall with the tower was only printed on a card. Its edges close in, and it is one of many: the others shoot up around it, thin as playing cards. */
export const towerIsACard = {
  k: 'fn', lead: 0.24, dur: 1.24,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.45', '3.46');
    const plan = delawarePlan(next);
    const share = s2(u);
    const goal = onScreen([OURS.x - OURS.w / 2, OURS.y - OURS.h], t, plan);
    const m = Math.exp(mix(0, Math.log(PRINT.k * goal[2]), share)); // so many times as big is the old picture
    const along = (1 - m) / (1 - PRINT.k * goal[2]);
    const [x, y] = [mix(PRINT.x, goal[0], along), mix(PRINT.y, goal[1], along)]; // here its left upper corner is
    const size = m / (PRINT.k * goal[2]); // so many times bigger than in the end the coast is
    const closing = s2(lin(0.02, 0.6, u));
    const [left, right, top] = [mix(-90, 0, closing), mix(1500, 350, closing), mix(-90, 0, closing)];
    const from = mix(-560, 0, closing);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.translate(-goal[0], -goal[1]);
    withUnit(size, () => delaware(ctx, t, next, {
      rise: (px, row) => (row === 3 ? 1 : bk(lin(0.3 + 0.24 * clamp(Math.abs(px - OURS.x) / 900) + (row ? 0 : 0.1), 0.62 + 0.3 * clamp(Math.abs(px - OURS.x) / 900) + (row ? 0 : 0.06), u), 1.2)),
      between: (c) => { // here in the row stands the old picture as a sheet of paper
        c.save();
        c.translate(OURS.x - OURS.w / 2, OURS.y - OURS.h);
        c.scale(PRINT.k, PRINT.k);
        const tall = mix(1700, (OURS.h + 24) / PRINT.k - top, closing); // in the end it stands behind the quay like the others
        const outline = (q) => q.roundRect(left + from, top, right - left - from, tall, 33 * closing);
        c.save();
        c.beginPath();
        outline(c);
        c.clip();
        c.translate(-PRINT.x, -PRINT.y);
        withUnit(PRINT.k, () => growing(c, t, s, { falls: lin(0, 0.42, u) }));
        c.restore();
        c.beginPath();
        c.roundRect(left + from + 9, top + 9, right - left - from - 18, tall - 18, 25 * closing);
        c.lineWidth = 17.5;
        c.strokeStyle = '#f3e9f4';
        c.stroke();
        c.restore();
      },
    }));
    ctx.restore();
  },
};
