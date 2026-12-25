// 3.30 and 3.31 · Kaia drives her boss up a steep street like a child its hoop. What she says about it stands on the walls of the houses. Then notes fall out of the boss.
import { memo, art, blob, circlePts, clamp, form, glide, H, halo, limb, lin, mix, mixHex, P, personS, plate, prng, rgba, s2, scaled, sh, spline, STRIDE, W, widthOf } from '../../../../bausatz/index.mjs';
import { turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { dot, lastDot, password, passwordPlan, passwordPush } from './s3_password.mjs';
import { armTo, clipped, longShadow, type } from './s3_teile.mjs';

const SLOPE = 0.235;
export const uphill = (x) => 1018 - SLOPE * x; // where the wheel runs
const WHEEL = 104;
const KAIA = 340;

/** When what happens in 3.30 and 3.31 */
export function hoopPlan(s) {
  const a = s.r('3.30');
  const b = s.r('3.31');
  const w = (word, nth = 0) => s.T.G(word, nth, a - 0.08);
  return {
    a, b, words: [w('i'), w('have'), w('to'), w('boss'), w('the'), w('boss', 1), w('more'), w('than'), w('in'), w('a'), w('normal'), w('situation')],
    name: s.T.G('kaia', 0, a + 2.6), stumble: b - 0.12, forgets: s.T.G('forgets', 0, b - 0.05), things: s.T.G('things', 0, b), end: s.r('3.32'),
  };
}
/** Where the wheel is on its way up */
function wheelX(t, plan) {
  const x = glide(t, [[plan.a - 0.4, -40], [plan.a + 0.75, 356], [plan.a + 2.4, 800], [plan.stumble - 0.25, 1236], [plan.stumble + 0.12, 1286], [plan.stumble + 0.5, 1262], [plan.end + 0.4, 1262]]);
  return x;
}

// ── the street ──
const sky = () => memo('hoop sky', () => plate(W + 200, H + 120, (x, y) => clamp(0.1 + 0.9 * clamp(1 - y / 760) - 0.25 * clamp(1 - x / 500)),
  [[0, '#ffe9c0'], [0.26, '#ffb98e'], [0.56, '#d07f9f'], [1, '#5c50b0']], { grain: 0.14, step: 5, seed: 71 }));
/** One big house front of boards: x0..x1, top. The words come later */
function facade(c, x0, x1, top, { wall, lit, shade, trim, dark, door, seed }) {
  form(c, [[x0, top], [x1, top], [x1, uphill(x1) + 30], [x0, uphill(x0) + 30]], wall, sh(x1 + 20, 0, x0 + (x1 - x0) * 0.4, 0, shade, 0.65), sh(x0 - 10, 0, x0 + 260, 0, lit, 0.75), sh(0, uphill(x0) + 40, 0, uphill(x0) - 340, shade, 0.5));
  for (let y = top + 18; y < uphill(x0); y += 27) form(c, (q) => q.rect(x0, y, x1 - x0, 2.4), rgba(shade, 0.42));
  form(c, (q) => q.rect(x0 - 14, top - 26, x1 - x0 + 28, 40), trim, sh(0, top + 20, 0, top - 14, shade, 0.75));
  const random = prng(seed);
  // windows and a door below the words, each on its own step of the hill
  for (let x = x0 + 74; x < x1 - 150; x += 186) {
    const floor = uphill(x + 60);
    const isDoor = Math.round((x - x0 - 74) / 186) === door;
    const [w, h] = isDoor ? [104, 212] : [100, 132];
    const y = isDoor ? floor - h : floor - 232;
    form(c, (q) => q.rect(x - 15, y - 15, w + 30, h + (isDoor ? 15 : 34)), trim, sh(x + w + 20, 0, x + 20, 0, shade, 0.65));
    form(c, (q) => q.rect(x, y, w, h), isDoor ? dark : random() > 0.5 ? '#ffd9a2' : dark, sh(x, y, x + w, y + h, isDoor ? shade : '#cfc2f2', 0.55));
    if (!isDoor) form(c, (q) => { q.rect(x + w / 2 - 3, y, 6, h); q.rect(x, y + h * 0.45, w, 6); }, trim);
    else form(c, circlePts(x + w - 16, y + h * 0.55, 6, 14), '#f0b75a');
  }
}
/** The two house fronts along the street: x0 to x1, top edge, colours, door = which of the lower openings is one */
export const HOUSES = [
  { x0: 150, x1: 964, top: 60, wall: '#3a48ac', lit: '#ff9f8c', shade: '#1a1c66', trim: '#b3a2dc', dark: '#1a1a58', door: 2, seed: 3 },
  { x0: 980, x1: 2120, top: -40, wall: '#623f98', lit: '#e8848c', shade: '#291a66', trim: '#c09fcc', dark: '#22175e', door: 0, seed: 8 },
];
/** The low sun comes up the street from the left: house fronts and pavement are warm there, to the right and towards us everything lies in deep shade */
const street = () => art('hoop street', W + 200, H + 120, (c) => {
  c.drawImage(sky(), 0, 0);
  c.translate(100, 60);
  // down the hill, the bay and the bridge in the fog
  halo(c, 40, 600, 330, '#fff0cc', 0.9);
  form(c, [[-100, 800], [-100, 640], [160, 640], [160, 800]], '#d48fa2', sh(0, 800, 0, 650, '#9a6aae', 0.8));
  for (const [x, k] of [[36, 1], [128, 0.6]]) for (const side of [-1, 1]) form(c, (q) => q.rect(x + side * 15 * k - 4 * k, 640 - 250 * k, 8 * k, 260 * k), '#96609e', sh(0, 650, 0, 640 - 140 * k, '#f5b49a', 0.9));
  form(c, limb(spline([[-100, 500], [36, 396], [84, 476], [128, 492], [170, 540]], 30), Array(5).fill(2.6)), '#96609e');
  form(c, [[-100, 760], [40, 742], [160, 748], [160, 1100], [-100, 1100]], '#a76f9f', sh(0, 1000, 0, 750, '#5f4796', 0.85));
  for (const house of HOUSES) facade(c, house.x0, house.x1, house.top, house);
  // the gap between them, in shade
  form(c, [[962, -80], [982, -80], [982, uphill(982) + 20], [962, uphill(962) + 20]], '#170f48');
  // pavement, kerb, street, rails
  const strip = (from, to) => [[-110, uphill(-110) + from], [W + 110, uphill(W + 110) + from], [W + 110, uphill(W + 110) + to], [-110, uphill(-110) + to]];
  form(c, strip(-6, 58), '#a17ab4', sh(W, 0, 500, 0, '#4a3990', 0.8), sh(-100, 0, 760, 0, '#ffc9a0', 0.85));
  for (let x = -80; x < W + 100; x += 118) form(c, limb([[x, uphill(x) - 6], [x - 34, uphill(x - 34) + 58]], [1.4, 2.2]), rgba('#3d2c7a', 0.55));
  form(c, strip(56, 82), '#e8c0c8', sh(W, 0, 400, 0, '#5d4a9e', 0.85));
  form(c, strip(80, 1200), '#4c3a88', sh(0, H + 120, 300, 640, '#1b1250', 0.95), sh(-100, 900, 760, 700, '#d67f8c', 0.7));
  for (const [from, wide] of [[196, 10], [236, 6], [392, 13]]) form(c, strip(from, from + wide), rgba('#150d42', 0.75));
  for (const from of [192, 387]) form(c, strip(from, from + 4), rgba('#ffc6a6', 0.7));
}, 1);
/** Something dark close to the lens: a hydrant at the kerb */
const hydrant = () => art('hoop hydrant', 320, 460, (c) => {
  const [iron, ring] = ['#1c1450', '#2b2068'];
  const lit = (x) => sh(x, 0, x + 34, 0, '#f79c8c', 0.85);
  form(c, (q) => q.roundRect(92, 380, 136, 90, 10), iron, lit(88));
  form(c, (q) => blob(q, [[104, 390, 1], [108, 170], [212, 170], [216, 390, 1]], { k: 0.3 }), iron, lit(98), sh(230, 0, 160, 0, '#0f0a34', 0.8));
  form(c, (q) => q.ellipse(160, 268, 44, 44, 0, 0, 7), ring, sh(110, 230, 150, 262, '#f79c8c', 0.8));
  form(c, circlePts(160, 268, 15, 24), '#0f0a34');
  for (const x of [66, 214]) form(c, (q) => q.roundRect(x, 218, 40, 60, 8), iron, lit(x - 4));
  form(c, (q) => q.roundRect(90, 150, 140, 30, 8), ring, lit(86));
  form(c, (q) => blob(q, [[104, 152, 1], [118, 96], [160, 76], [202, 96], [216, 152, 1]]), iron, lit(100));
  form(c, (q) => q.roundRect(142, 48, 36, 36, 6), ring, lit(138));
}, 1);
/** The sign with the name of the street, on both sides the same: whose words these are can be read from the first one on. round 0..1 = half a turn about its post */
function streetSign(ctx, t, round) {
  const [x, y] = [1628, 512];
  const face = Math.abs(Math.cos(Math.PI * round)); // 1 = flat towards us, 0 = we see its edge
  form(ctx, limb([[x, y - 74], [x, 866]], [8, 10]), '#4a3488', sh(x - 12, 0, x + 3, 0, '#ffcdb4', 0.85));
  form(ctx, circlePts(x, y - 80, 14, 24), '#4a3488', sh(x - 14, y - 90, x + 2, y - 80, '#ffcdb4', 0.85));
  scaled(ctx, x, y, 1, (c) => {
    c.scale(Math.max(0.035, face), 1);
    form(c, (q) => q.roundRect(-216, -46, 432, 104, 10), '#7a62b0');
    form(c, (q) => q.roundRect(-222, -52, 432, 104, 10), mixHex('#c3acd8', '#fff8ea', face), sh(240, 70, 60, 0, '#c9b0d6', 0.7));
    type(c, 'KAIA RIVERA', -6, 22, { size: 56, font: 'sans', weight: 800, sp: 2, align: 'center', color: '#33256e' });
  });
}
/** At her name the sign turns once about its rusty post and swings out */
function signTurns(t, plan) {
  const from = plan.name - 0.14;
  const wide = 0.52;
  const after = Math.max(0, t - from - wide);
  return s2(lin(from, from + wide, t)) + 0.07 * Math.sin(after * 11) * Math.exp(-after * 5);
}
/** What she says, painted on the boards */
function wallWords(ctx, t, plan) {
  const lines = [
    { x: 206, y: 206, size: 150, words: [['“I', 0], ['HAVE', 1]] }, { x: 252, y: 350, size: 150, words: [['TO', 2], ['BOSS', 3]] }, { x: 252, y: 494, size: 150, words: [['THE', 4], ['BOSS', 5]] },
    { x: 1036, y: 170, size: 126, words: [['MORE', 6], ['THAN', 7]] }, { x: 1036, y: 290, size: 126, words: [['IN', 8], ['A', 9], ['NORMAL', 10]] }, { x: 1036, y: 410, size: 126, words: [['SITUATION”', 11]] },
  ];
  for (const { x, y, size, words } of lines) {
    let at = x;
    for (const [word, index] of words) {
      const wide = widthOf(ctx, word, { size });
      const paint = s2(lin(plan.words[index] - 0.14, plan.words[index] + 0.16, t));
      if (paint > 0) {
        clipped(ctx, (c) => c.rect(at - 12, y - size, (wide + 24) * paint, size * 1.3), (c) => {
          type(c, word, at, y, { size, color: '#fff3dc' });
          const wall = index < 6 ? HOUSES[0] : HOUSES[1];
          for (let line = wall.top + 18; line < y + 40; line += 27) if (line > y - size) form(c, (q) => q.rect(at - 12, line, wide + 24, 2.4), rgba(wall.shade, 0.28)); // the boards under the paint
        });
      }
      at += wide + size * 0.23;
    }
  }
}

// ── the two of them ──
/** The apron from the side, on somebody drawn with personS. flutter 0..1 */
function apronSide(c, t, flutter) {
  const wave = 10 * Math.sin(t * 9) * flutter;
  form(c, limb([[30, -742], [22, -784], [2, -818]], [8, 8, 7]), '#efe0d8', sh(-20, 0, 40, 0, '#a58ac6', 0.6));
  form(c, limb([[60, -566], [-20, -560], [-82, -566]], [7, 7, 7]), '#efe0d8', sh(0, -540, 0, -566, '#a58ac6', 0.6));
  for (const [dx, dy, k] of [[-96, 34, 1], [-74, 62, -1]]) form(c, limb(spline([[-80, -566], [-80 + dx * 0.5, -566 + dy * 0.2 + wave * k], [-80 + dx, -566 + dy + wave]], 10), [8, 11, 6]), '#fbeee4', sh(-80 + dx, -480, -80, -566, '#a58ac6', 0.6));
  form(c, (q) => blob(q, [[22, -746, 1], [70, -738], [88, -650], [90, -566], [128 + wave * 0.4, -450], [150 + wave, -336], [96 + wave * 0.6, -316], [44, -330], [36, -450], [30, -566]]), '#fbeee4', sh(10, 0, 74, 0, '#a58ac6', 0.6), sh(170, 0, 110, 0, '#ffffff', 0.5), sh(0, -300, 0, -430, '#a58ac6', 0.45));
}
/** Kaia behind the wheel, (x, y) = her feet. reach = where the tip of her stick is, in px */
function driver(ctx, t, x, y, way, running, tip, shade) {
  const ph = way / (STRIDE * KAIA);
  const options = { t, ph, amp: 0.95 * running, look: CAST.kaia, hair: 'bun', arms: 'none', lean: -0.35 * running, bow: 0.1 * running, wind: 0.5 * running, l: 1, r: 0.3 };
  const [sx, sy] = [x + 0.262 * KAIA, y - 0.72 * KAIA + 8 * Math.sin(ph * 12.6) * running]; // her hand
  longShadow(ctx, [x + 6, y - 2], [x + 470, y + 96], KAIA, (c, look) => personS(c, 0, 0, 1000, { ...options, look, arms: 'down' }), { colour: '#1b1250', a: 0.7 * shade });
  scaled(ctx, x, y, 1, (c) => {
    scaled(c, 0, 0, KAIA / 1000, (q) => { // the arm on the far side swings
      const swing = Math.sin(ph * 2 * Math.PI) * running;
      armTo(q, CAST.kaia, [20, -760], [70 - 120 * swing, -500 + 30 * Math.abs(swing)], { bend: 1, l: 0.3, r: 0.4, back: '#6a5aa8' });
    });
    personS(c, 0, 0, KAIA, options);
    c.save();
    c.scale(KAIA / 1000, KAIA / 1000);
    c.translate(0, 8 * running);
    c.rotate(0.06 * running);
    apronSide(c, t, running);
    c.restore();
  }, -0.06);
  form(ctx, limb([[sx - 26, sy + 14], tip], [5, 4]), '#e6b36a', sh(0, sy + 60, 0, sy - 10, '#8a4a6a', 0.7));
  scaled(ctx, x, y, KAIA / 1000, (c) => armTo(c, CAST.kaia, [8, -752 + 8 * running], [((sx - x) / KAIA) * 1000, ((sy - y) / KAIA) * 1000], { bend: -1, l: 0.9, r: 0.3 }));
}

// ── the notes ──
const SCRIBBLE = (seed) => art(`hoop note ${seed}`, 150, 116, (c) => {
  const random = prng(seed * 7 + 3);
  form(c, (q) => q.roundRect(4, 4, 142, 108, 5), ['#fff4e0', '#ffe3c4', '#efe3fb', '#dff4f6'][seed % 4], sh(150, 130, 60, 50, '#b79cc8', 0.7));
  for (let i = 0; i < 4; i++) form(c, limb(spline([[20, 26 + i * 21], [50, 22 + i * 21 + 6 * random()], [84, 29 + i * 21 - 5 * random()], [70 + 56 * random(), 26 + i * 21]], 14), [2.4, 2.8, 2.6, 2.2]), '#5a4596');
}, 1);
const NOTES = (() => {
  const random = prng(503);
  return Array.from({ length: 15 }, (_, i) => ({ start: i * 0.055, angle: -Math.PI * (0.32 + 0.52 * random()), speed: 620 + 520 * random(), spin: (random() - 0.5) * 9, size: 0.5 + 0.35 * random(), x: mix(330, 1230, random()), lie: (random() - 0.5) * 0.8, deep: 20 + 190 * random(), seed: i }));
})();
/** Note i at time t: { x, y, turn, flat, size } or null. After 1.1 s it lies on the street */
export function noteAt(i, t, plan) {
  const note = NOTES[i];
  const since = t - plan.stumble - note.start;
  if (since <= 0) return null;
  const from = [1286, uphill(1286) - WHEEL];
  const goal = [note.x, uphill(note.x) + note.deep];
  const flown = clamp(since / 1.08);
  const u = flown < 0.6 ? 1.25 * flown : 1 - 1.5625 * (1 - flown) ** 2; // the last bit it sinks more and more slowly, as paper does
  const x = mix(from[0], goal[0], 1 - (1 - u) ** 1.6) + 26 * Math.sin(since * 7 + i) * (1 - u);
  const y = mix(from[1], goal[1], u) - 330 * (0.7 + 0.5 * ((i * 37) % 10) / 10) * 4 * u * (1 - u) * (1 - 0.4 * u);
  return { x, y, turn: mix(note.spin * 0.6, note.lie, s2(u)), flat: mix(Math.cos(since * 11 + i), 0.52, u ** 2), size: note.size * (0.7 + 0.5 * (note.deep / 210)), down: u >= 1 };
}
/** The big note that comes up to us: { x, y, k, turn } */
export const SAID = { x: 548, y: 742, wide: 760, high: 330 };
/** Where the big note is: { u, x, y, k, turn }, u 0..1 = how far it has come, k = its size */
export function saidAt(t, plan) {
  const u = clamp((t - plan.stumble - 0.02) / 0.42);
  const land = 1 - (1 - u) ** 3;
  const wobble = Math.exp(-Math.max(0, t - plan.stumble - 0.44) * 6) * Math.sin(Math.max(0, t - plan.stumble - 0.44) * 16);
  return { u, x: mix(1286, SAID.x, land), y: mix(uphill(1286) - WHEEL, SAID.y, land) - 120 * 4 * u * (1 - u), k: mix(0.08, 1, land), turn: mix(2.2, -0.05, land) + 0.03 * wobble };
}
/** The shadow the big note throws on the street */
export function saidShadow(ctx, x, y, k, turn, much = 1) {
  scaled(ctx, x + 22 * k, y + 26 * k, k, (c) => form(c, (q) => q.rect(-SAID.wide / 2, -SAID.high / 2, SAID.wide, SAID.high), rgba('#150d42', 0.5 * much)), turn);
}
/** Its paper and what is written on it. (0, 0) = its middle */
export function said(c, first, second) {
  const { wide, high } = SAID;
  form(c, (q) => blob(q, [[-wide / 2, -high / 2, 1], [wide / 2, -high / 2 + 6, 1], [wide / 2 - 4, high / 2 - 44, 1], [wide / 2 - 62, high / 2, 1], [-wide / 2 + 5, high / 2 - 3, 1]]), '#fff6e4', sh(wide / 2 + 60, high / 2 + 60, 60, 0, '#d9b9cc', 0.7), sh(-wide / 2, -high / 2 - 20, 0, 0, '#ffffff', 0.8));
  form(c, [[wide / 2 - 4, high / 2 - 44], [wide / 2 - 62, high / 2], [wide / 2 - 56, high / 2 - 50]], '#d3b0cc');
  const pen = (text, y, share) => clipped(c, (q) => q.rect(-wide / 2, y - 130, wide * share, 180), (q) => type(q, text, 0, y, { size: 128, align: 'center', color: '#33256e' }));
  if (first > 0) pen('“SHE FORGETS', -14, first);
  if (second > 0) pen('THINGS.”', 116, second);
}

/** How far the camera has gone along with them, in px (a quarter of it downwards) */
export const trackAt = (t, plan) => -26 * lin(plan.a, plan.end, t);
/** 3.30 and 3.31. show = { wheel: false } leaves her out, { notes: false } without the notes, shade 0..1 = how dark the shadows of the two are */
export function bossTheBoss(ctx, t, s, show = {}) {
  const plan = hoopPlan(s);
  const x = wheelX(t, plan);
  const start = wheelX(plan.a - 0.4, plan);
  const speed = (wheelX(t + 0.03, plan) - wheelX(t - 0.03, plan)) / 0.06;
  const running = clamp(Math.abs(speed) / 170);
  const track = trackAt(t, plan);
  ctx.save();
  ctx.translate(track, 0.25 * track);
  ctx.drawImage(street(), -100, -60);
  wallWords(ctx, t, plan);
  streetSign(ctx, t, signTurns(t, plan));
  // the wheel
  const shakes = t > plan.stumble ? Math.exp(-(t - plan.stumble) * 5) * Math.sin((t - plan.stumble) * 40) : 0;
  const jump = 30 * Math.sin(Math.PI * lin(plan.stumble - 0.05, plan.stumble + 0.2, t));
  const [wx, wy] = [x + 5 * shakes, uphill(x) - WHEEL * 1.02 - jump];
  const turn = ((x - start) * Math.sqrt(1 + SLOPE ** 2)) / WHEEL;
  const shade = show.shade ?? 1;
  const far = (2 * WHEEL) / KAIA; // the shadow of the wheel falls the way hers does
  longShadow(ctx, [x + 4, uphill(x) - 2], [x + 4 + 470 * far, uphill(x) - 2 + 96 * far], 2 * WHEEL, (c) => form(c, circlePts(0, -500, 500, 60), '#1b1250'), { a: 0.7 * shade });
  if (show.wheel !== false) {
    halo(ctx, wx, wy, 330, P.c2, 0.5);
    const kx = x - 214;
    driver(ctx, t, kx, uphill(kx) + 2, x - start, running, [wx - WHEEL * 0.93, wy - 20], shade);
    turbine(ctx, wx, wy, WHEEL, { turn, blur: 0.3 * running, lit: 0.95, glow: 0.7 });
  }
  if (show.notes !== false && t > plan.stumble) {
    for (let i = 0; i < NOTES.length; i++) {
      const at = noteAt(i, t, plan);
      if (at) paperNote(ctx, at, i);
    }
    const big = saidAt(t, plan);
    if (big.u > 0) {
      saidShadow(ctx, big.x, big.y, big.k, big.turn);
      scaled(ctx, big.x, big.y, big.k, (c) => said(c, s2(lin(plan.forgets - 0.2, plan.forgets + 0.16, t)), s2(lin(plan.things - 0.1, plan.things + 0.2, t))), big.turn);
    }
  }
  ctx.restore();
  ctx.drawImage(hydrant(), 1610 + 2.4 * track, 700, 320, 460);
}
/** One of the small notes. at = what noteAt() gives, i = its number, which chooses what is scribbled on it */
export function paperNote(ctx, at, i) {
  ctx.save();
  ctx.translate(at.x, at.y);
  ctx.rotate(at.turn);
  ctx.scale(at.size, at.size * Math.max(0.08, Math.abs(at.flat)) * Math.sign(at.flat || 1));
  ctx.drawImage(SCRIBBLE(i % 8), -75, -58, 150, 116);
  ctx.restore();
}
/** How many small notes fall */
export const NOTE_COUNT = NOTES.length;

// ── 3.29 → 3.30 ──
/** The last dot rolls out of the door. Outside it is as big as a wheel, and it is her. */
export const dotIsTheBoss = {
  k: 'fn', lead: 0.52, dur: 1.02,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.30', '3.32');
    const plan = hoopPlan(next);
    const pan = smooth(0.04, 0.8, u);
    const wide = W + 170;
    ctx.save();
    ctx.translate(-wide * pan, 0);
    if (pan < 0.99) password(ctx, t, s, { last: false });
    ctx.restore();
    ctx.save();
    ctx.translate(wide * (1 - pan), 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, -10, W + 200, H + 20);
    ctx.clip();
    bossTheBoss(ctx, t, next, { wheel: u > 0.86, shade: smooth(0.68, 1, u) });
    ctx.restore();
    // the frame of the door between inside and outside
    form(ctx, (q) => q.rect(-172, -10, 174, H + 20), '#6a4a98', sh(-172, 0, -40, 0, '#3f2a74', 0.85), sh(6, 0, -30, 0, '#ffdcbc', 0.9));
    form(ctx, (q) => q.rect(-120, -10, 5, H + 20), rgba('#2a1c5c', 0.6));
    ctx.restore();
    if (u > 0.86) return;
    // the dot on its way
    const at = lastDot(t, passwordPlan(s));
    const push = passwordPush(t, passwordPlan(s));
    const x = wheelX(t, plan);
    const goal = [x, uphill(x) - WHEEL * 1.02];
    const go = smooth(0.18, 0.86, u);
    const place = at ? [960 + (at.x - 960) * push - wide * pan, 560 + (at.y - 560) * push] : goal;
    const [px, py] = [mix(place[0], goal[0], go), mix(place[1], goal[1], go) - 60 * Math.sin(Math.PI * go)];
    const r = mix(29 * push, WHEEL, smooth(0.3, 0.86, u));
    const change = smooth(0.42, 0.7, u);
    halo(ctx, px, py, r * 3.2, P.c2, 0.5 * change);
    if (change > 0) turbine(ctx, px, py, r, { turn: ((x + 40) * 1.027) / WHEEL, blur: 0.3, lit: 0.95, glow: 0.7 * change });
    if (change < 1) {
      ctx.save();
      ctx.globalAlpha *= 1 - change;
      ctx.translate(px, py);
      ctx.rotate(u * 14);
      ctx.translate(-px, -py);
      dot(ctx, px, py, r / 29);
      ctx.restore();
    }
  },
};
