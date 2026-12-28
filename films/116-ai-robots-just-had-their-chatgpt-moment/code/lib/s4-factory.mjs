// 4.01 to 4.07, the first clue: two popcorns as large as boulders on the stove, the first one is a factory, the factory is a cuckoo clock, its robots go out into the world and one mind learns from all of them.
import { at, bk, clamp, even, form, halo, limb, lin, memo, mix, mixHex, morph, orb, osc, P, personS, plate, prng, q4, ring, s2, scaled, sh, spline, spring, stage, type, W, xo } from '../../../../bausatz/index.mjs';
import { between, capsule, CAST, cup, GOLD, IRON, label, lampFor, matter, mindDisc, oval, part, plank, put, robotF, robotS, SHELL, skillet, steam } from './signs.mjs';
import { art, boulder, carton, FLUFF, flight, husk, moon, platter, pool, puff, puffsOf, source, WOOD } from './s4.mjs';

// ── 4.01: the stove at night ──
const MOONLIGHT = [-500, -900];
export const CLUES = { one: [700, 600], two: [1220, 600], w: 300 };
const nightWall = () => memo('clue wall', () => plate(W + 200, 1280, (x, y) => 0.98 - Math.hypot((x - 420) / 1700, (y - 250) / 1000) ** 1.05, [[0, '#060924'], [0.35, '#0b1340'], [0.7, '#172a72'], [1, '#2b49a8']], { grain: 0.24 }));
const tiles = () => memo('clue tiles', () => {
  const lines = [];
  for (let y = 20; y < 660; y += 128) lines.push(plank(-100, y, W + 200, 3));
  for (let row = 0; row < 5; row++) for (let x = -100 + (row % 2) * 128; x < W + 100; x += 256) lines.push(plank(x, 20 + row * 128, 3, 128));
  return lines;
});
export function kitchenWall(ctx) {
  ctx.drawImage(nightWall(), -100, -100);
  ctx.save();
  ctx.globalAlpha *= 0.34;
  for (const line of tiles()) form(ctx, line, '#070b2c');
  ctx.restore();
}
/** Everything on the stove. first = the first popcorn is there (it goes its own way in the transition) */
function stove(ctx, t, s, { first = true } = {}) {
  const [two, closer] = [s.w('two'), s.w('closer')];
  const [one, other] = [at(t, two - 0.1, 0.5, s2), at(t, s.w('clues') - 0.02, 0.5, s2)];
  // the window with the moon in it: the only light
  form(ctx, plank(92, 40, 356, 400, 6), '#070b2c');
  form(ctx, plank(108, 56, 324, 368), '#1a2f86', sh(110, 420, 400, 60, '#3f62c8', 0.8));
  ctx.save();
  ctx.beginPath();
  ctx.rect(108, 56, 324, 368);
  ctx.clip();
  moon(ctx, 292 + osc(t, 3, 1), 196, 62);
  ctx.restore();
  for (const bar of [[262, 56, 14, 368], [108, 232, 324, 12]]) form(ctx, plank(...bar), '#070b2c');
  form(ctx, plank(76, 436, 388, 22, 4), '#3450a8', sh(80, 436, 400, 440, '#a9bdf5', 0.7));
  halo(ctx, 270, 240, 620, '#5f82e8', 0.32, { grain: 0.4 });
  // the enamel top, seen from almost its own height, and the light that lies across it
  form(ctx, [[-120, 640], [W + 120, 640], [W + 120, 752], [-120, 752]], '#101a56', sh(300, 640, 1700, 760, '#2f4cae', 0.75), sh(0, 758, 0, 700, '#070b2c', 0.5));
  form(ctx, [[300, 640], [1080, 640], [1560, 752], [420, 752]], null, sh(420, 660, 1500, 740, '#8fa8f4', 0.75));
  skillet(ctx, 1840, 706, 1120, { lamp: [200, -200], lid: [0, 0, 0], flip: true, light: IRON });
  // long shadows away from the window
  for (const [x, y] of [CLUES.one, CLUES.two]) {
    form(ctx, even([[x - 118, 712, 1], [x + 60, 690], [x + 420, 716], [x + 520, 744, 1], [x + 120, 750, 1], [x - 90, 734]], 70), null, sh(x, 700, x + 540, 740, '#050820', 0.9));
  }
  // you, no taller than a grain of corn
  const step = at(t, closer - 0.5, 0.9, s2);
  const yx = 936 + 14 * step;
  form(ctx, [[yx - 8, 724], [yx + 10, 722], [yx + 150, 746], [yx + 110, 750]], null, sh(yx, 720, yx + 160, 748, '#050820', 0.85));
  personS(ctx, yx, 726, 146, { ...CAST.you, t, nod: 0.7, turn: 0.4 + 0.5 * s2(lin(two, closer, t)), ph: step * 0.35, amp: Math.sin(Math.PI * step), l: 1, r: 0.2 });
  const glow = (y, h) => { // of the two knobs: behind the popcorns, and further down on the front
    ctx.save();
    ctx.beginPath();
    ctx.rect(-200, y, W + 400, h);
    ctx.clip();
    halo(ctx, CLUES.one[0], 836, 220, P.amber, 0.5 * one, { grain: 0.3 });
    halo(ctx, CLUES.two[0], 836, 220, P.amber, 0.5 * other, { grain: 0.3 });
    ctx.restore();
  };
  glow(500, 246);
  boulder(ctx, ...CLUES.two, CLUES.w, { seed: 1, lamp: MOONLIGHT });
  if (first) boulder(ctx, ...CLUES.one, CLUES.w, { lamp: MOONLIGHT });
  // the front of the stove with two knobs: each clue has its number
  form(ctx, plank(-120, 748, W + 240, 420), '#111a58', sh(0, 1100, 0, 760, '#060924', 0.9), sh(200, 748, 1500, 830, '#2a429c', 0.6));
  form(ctx, plank(-120, 746, W + 240, 9), '#7f97ea', sh(1900, 750, 700, 750, '#1c2b74', 0.95));
  glow(746, 500);
  [[CLUES.one[0], '1', one, two], [CLUES.two[0], '2', other, s.w('clues')]].forEach(([x, number, on, start]) => {
    const turn = -0.5 * (1 - bk(lin(start - 0.12, start + 0.26, t), 2.4));
    pool(ctx, x + 12, 846, 88, 86, 0.7);
    part(ctx, oval([x, 836], 84), matter('#2a3278', '#8f9ff0', '#0c1140', '#e6ecff'), MOONLIGHT, { edge: 0.05 });
    part(ctx, oval([x, 836], 66), matter('#1d2564', '#5a6cc8', '#0a0f38', '#b9c6ff'), MOONLIGHT, { edge: 0.04 });
    scaled(ctx, x, 836, 1, (c) => type(c, number, 0, 36, { size: 108, align: 'center', color: mixHex('#5a6cc8', P.g1, Math.round(on * 16) / 16) }), turn);
  });
}

// ── 4.02 to 4.04: the first popcorn is a factory, and the factory is a cuckoo clock ──
const HOUSE = { x: 600, left: 290, right: 910, eave: 340, foot: 700, dial: [600, 560, 104], door: [600, 452] };
const ROOF = matter('#7c86cf', '#e6ebff', '#2c3482', '#ffffff');
const WALL = matter('#3a4196', '#8f9df0', '#171c58', '#dfe6ff');
const N = 110;
const shed = (i) => {
  const [x, w] = [HOUSE.left + 4 + i * 122.4, 122.4];
  return even([[x, HOUSE.eave + 4, 1], [x + 8, HOUSE.eave - 104, 1], [x + 26, HOUSE.eave - 110, 1], [x + w, HOUSE.eave - 6, 1], [x + w, HOUSE.eave + 4, 1]], N, 0.3);
};
/** The big pieces of the house in the order of the puffs of a popcorn: five roofs, two halves of the wall, the ring of the dial */
const PIECES = [
  ...[0, 2, 4, 1, 3].map((i) => ({ outline: shed(i), light: ROOF })),
  { outline: even([[HOUSE.left, HOUSE.eave, 1], [HOUSE.x + 1, HOUSE.eave, 1], [HOUSE.x + 1, HOUSE.foot, 1], [HOUSE.left + 12, HOUSE.foot, 1]], N, 0.3), light: WALL },
  { outline: even([[HOUSE.x - 1, HOUSE.eave, 1], [HOUSE.right, HOUSE.eave, 1], [HOUSE.right - 12, HOUSE.foot, 1], [HOUSE.x - 1, HOUSE.foot, 1]], N, 0.3), light: WALL },
  { outline: even(oval([HOUSE.dial[0], HOUSE.dial[1]], HOUSE.dial[2] + 18), N, 0.5), light: WOOD.warm },
];
const bandOf = (s) => ({ // when the door opens: calmly in the first sentence, five times against one in the second
  slow: ['january', 'shipped', 'humanoid', 'roughly', 'minutes', 'night'].map((word) => s.w(word)),
  quick: Array.from({ length: 5 }, (_, i) => s.w('five') + 0.05 + i * 0.32),
  small: s.w('five') + 0.6,
});
const FLIGHT = 0.62; // seconds from the door into the carton
const opening = (t, calls) => calls.reduce((most, call) => Math.max(most, s2(lin(call - 0.14, call + 0.02, t)) * (1 - s2(lin(call + 0.34, call + 0.5, t)))), 0);

/** One little robot on its way from the door [x, y] into a carton at [bx, by] of width bw: comes out, looks, hops. Nothing once it sits */
function hopper(ctx, t, call, [x, y], h, [bx, by], bw, lamp) {
  const u = lin(call + 0.12, call + 0.12 + FLIGHT, t);
  const out = s2(lin(call - 0.08, call + 0.1, t));
  if (out <= 0 || u >= 1) return;
  const px = mix(x, bx, u);
  const py = mix(y, by + h * 0.34, u) - 4 * 170 * (h / 150) * u * (1 - u);
  const arms = mix(-560, -900, Math.sin(Math.PI * u));
  ctx.save();
  ctx.beginPath();
  ctx.rect(-200, -400, 2400, (u > 0.55 ? by - bw * 0.04 : 1600) + 400);
  ctx.clip();
  robotF(ctx, px, py, h * mix(0.86, 1, out), { who: SHELL.day, lamp, eye: 1, lean: 0.3 * Math.sin(Math.PI * u) + 0.06 * ring(t - call, 5, 6), left: { to: [-250, arms] }, right: { to: [250, arms] } });
  ctx.restore();
}
/** A robot out of the door and the carton it drops into, which then shuts. w = width of the carton at [x, y] */
function delivery(ctx, t, call, door, h, [x, y], w, lamp) {
  const landed = call + 0.12 + FLIGHT;
  const shut = s2(lin(landed + 0.04, landed + 0.28, t));
  const give = 3 * ring(t - landed, 5, 7);
  carton(ctx, x, y + give, w, { shut, half: 'back', lamp });
  const above = t < call + 0.12 + 0.6 * FLIGHT;
  if (!above) hopper(ctx, t, call, door, h, [x, y], w, lamp);
  carton(ctx, x, y + give, w, { shut, half: 'front', lamp });
  if (above) hopper(ctx, t, call, door, h, [x, y], w, lamp);
}

/** The dial with its hands. turned = how many ten minutes have gone by */
function dial(ctx, [x, y, r], turned, grown, lamp) {
  if (grown <= 0) return;
  scaled(ctx, x, y, (r / 100) * Math.max(0.02, grown), (c) => {
    part(c, oval([0, 0], 100), matter('#ece2cf', '#fffaf0', '#8f86c0', '#ffffff'), lampFor(lamp, x, y, r / 100), { edge: 0.03, dark: 0.4 });
    for (let i = 0; i < 12; i++) form(c, put(plank(-2.6, -92, 5.2, i % 2 ? 9 : 17), [0, 0], (i * Math.PI) / 6), '#2a2f74');
    form(c, put(even([[-4.4, 12], [-3, -48], [0, -56], [3, -48], [4.4, 12]], 30), [0, 0], (turned / 72) * 2 * Math.PI + 0.9), '#1a1f5c');
    form(c, put(even([[-3.4, 16], [-2.2, -76], [0, -86], [2.2, -76], [3.4, 16]], 30), [0, 0], (turned / 6) * 2 * Math.PI), '#1a1f5c');
    form(c, oval([0, 0], 6.5), P.g3);
  });
}
/** Everything small on the house: eave, windows, door, dial, pendulum. grown 0..1 = it has come out of the walls */
function fittings(ctx, t, calls, grown, lamp) {
  const { left, right, eave, foot, x } = HOUSE;
  const turned = calls.reduce((sum, call) => sum + s2(lin(call - 0.12, call + 0.06, t)), 0);
  const open = opening(t, calls);
  const g = (from) => s2(lin(from, from + 0.4, grown));
  const w = (right - left + 44) * g(0);
  part(ctx, plank(x - w / 2, eave - 8, w, 24, 4), WOOD.warm, lamp, { edge: 0.05 });
  part(ctx, plank(x - w / 2 + 8, foot - 14, w - 16, 48 * g(0), 8), WOOD.warm, lamp, { edge: 0.04 });
  type(ctx, '2026', x, foot + 22, { size: 32, font: 'sans', weight: 700, sp: 5, align: 'center', a: g(0.5) });
  for (const [px, py] of [[348, 420], [440, 420], [348, 560], [440, 560], [760, 420], [852, 420], [760, 560], [852, 560]]) {
    const high = 92 * g(0.3);
    if (high < 2) continue;
    form(ctx, plank(px - 33, py + 46 - high, 66, high), P.g3, sh(px, py + 50, px, py - 50, P.g1, 0.9));
    form(ctx, plank(px - 2.5, py + 46 - high, 5, high), '#1a1f5c');
    form(ctx, plank(px - 33, py - 3 + (92 - high) / 2, 66, 5), '#1a1f5c');
    if (grown > 0.7) halo(ctx, px, py, 90, P.amber, 0.2 * lin(0.7, 1, grown), { grain: 0.2 });
  }
  dial(ctx, HOUSE.dial, turned, g(0.15), lamp);
  // the little door: two wings and warm light behind them
  const [dx, dy] = HOUSE.door;
  const size = g(0.4);
  if (size > 0.02) scaled(ctx, dx, dy, size, (c) => {
    const arch = even([[-46, 0, 1], [-46, -62], [-30, -90], [0, -100], [30, -90], [46, -62], [46, 0, 1]], 60, 0.5);
    form(c, arch, '#241c4c', orb(0, -30, 90, P.g2, 0.5 + 0.5 * open));
    halo(c, 0, -40, 190, P.amber, 0.75 * open, { grain: 0.3 });
    for (const side of [-1, 1]) {
      const wide = 46 * Math.max(0.1, 1 - 0.9 * open);
      form(c, arch, null, (q) => {
        q.save();
        q.translate(side * 46, 0);
        q.scale(-side * (wide / 46), 1);
        part(q, plank(0, -102, 46, 102), WOOD.warm, [side * 200, -400], { edge: 0.05 });
        form(q, plank(8, -70, 26, 50, 3), null, sh(0, -80, 40, -20, '#3a2450', 0.7));
        q.restore();
      });
    }
    part(c, plank(-60, -4, 120, 12, 3), WOOD.warm, [-300, -500]);
  });
}
/** The pendulum: on its disc the sun and the moon take turns, half a turn with every swing */
function pendulum(ctx, t, s, grown, lamp) {
  if (grown <= 0) return;
  const swing = 0.3 * Math.sin((t - s.a) * Math.PI * 1.62);
  const long = 190 * grown;
  const [x, y] = [HOUSE.x + Math.sin(swing) * long, HOUSE.foot + 4 + Math.cos(swing) * long];
  part(ctx, capsule([HOUSE.x, HOUSE.foot], [x, y], 5), GOLD, lamp);
  const flip = Math.cos((t - s.a) * Math.PI * 0.81); // 1 = sun, −1 = moon
  const wide = Math.max(0.06, Math.abs(flip));
  halo(ctx, x, y, 170, flip > 0 ? P.amber : '#8fa8f4', 0.5 * wide * grown);
  scaled(ctx, x, y, 0.72 * grown, (c) => {
    c.scale(wide, 1);
    if (flip > 0) {
      for (let i = 0; i < 12; i++) form(c, put([[-9, -72], [9, -72], [0, -104]], [0, 0], (i * Math.PI) / 6), P.g3);
      part(c, oval([0, 0], 70, 70, 0, 60), GOLD, [-300, -400], { edge: 0.05 }, orb(0, 0, 70, P.g1, 0.8));
    } else {
      part(c, oval([0, 0], 78, 78, 0, 60), matter('#26308a', '#6d82e0', '#0f1550', '#dfe6ff'), [-300, -400]);
      part(c, even([[10, -58], [-34, -40], [-54, 0], [-34, 42], [12, 58], [-10, 30], [-18, 0], [-10, -32]], 80), matter('#ece6da', '#ffffff', '#a9a4d6', '#ffffff'), [-300, -400]);
    }
  });
}
/** The factory. corn = [x, y, width] of the popcorn it grows out of, u 0..1 = how far it has become a house */
export function factory(ctx, t, s, { corn = null, u = 1 } = {}) {
  const from = corn && puffsOf(...corn, 0);
  const lamp = [-300, -700];
  const calls = bandOf(s);
  const all = [...calls.slow, ...calls.quick];
  const solid = s2(lin(0, 0.72, u));
  const grown = lin(0.55, 1, u);
  pendulum(ctx, t, s, s2(grown), lamp);
  if (grown > 0) for (const [x, i] of [[806, 0], [868, 1]]) { // chimneys, and what comes out of them is popcorn
    const high = 118 * s2(grown);
    part(ctx, plank(x - 17, HOUSE.eave - 60 - high, 34, high + 40), WALL, lamp);
    part(ctx, plank(x - 22, HOUSE.eave - 64 - high, 44, 14, 3), ROOF, lamp);
    if (grown > 0.6) for (let k = 0; k < 4; k++) {
      const share = ((t * 0.42 + k / 4 + i * 0.13) % 1);
      const r = (26 * Math.sin(Math.PI * Math.min(1, share * 1.15)) + 3) * lin(0.6, 1, grown);
      part(ctx, oval([x + 80 * share ** 1.4 + 10 * Math.sin(share * 9 + i), HOUSE.eave - 200 - 170 * share], r, r * 0.9), FLUFF.night, lamp, { edge: 0.06 });
    }
  }
  const outlineAt = (i) => (from ? morph(even(from[i], N), PIECES[i].outline, solid) : PIECES[i].outline);
  PIECES.forEach(({ light }, i) => {
    if (i === 5 && from && u < 0.4) husk(ctx, ...corn, 0, MOONLIGHT, 1 - lin(0.13, 0.4, u));
    if (i === 7 && u >= 1) return dialRing(ctx, lamp);
    const outline = outlineAt(i);
    const material = from ? between(FLUFF.night, light, solid) : light;
    if (from && solid < 0.5) puff(ctx, outline, material, lerpLamp(solid));
    else part(ctx, outline, material, lerpLamp(solid), { edge: mix(0.05, 0.03, solid), wrap: mix(0.5, 0.36, solid), dark: 0.5 });
    if (i < 5) ribs(ctx, i, outline, lin(0.7, 1, u));
    return undefined;
  });
  if (grown > 0) fittings(ctx, t, all, grown, lamp);
}
const lerpLamp = (share) => [mix(MOONLIGHT[0], -300, share), mix(MOONLIGHT[1], -700, share)];
const dialRing = (ctx, lamp) => part(ctx, PIECES[7].outline, WOOD.warm, lamp, { edge: 0.05 });
/** Skylight on the steep side of a roof */
function ribs(ctx, i, outline, a) {
  if (a <= 0) return;
  const k = [0, 2, 4, 1, 3][i];
  const x = HOUSE.left + 4 + k * 122.4;
  ctx.save();
  ctx.globalAlpha *= a;
  for (let r = 1; r < 5; r++) form(ctx, [[x + 24 + r * 19, HOUSE.eave - 104 + r * 18.6], [x + 27 + r * 19, HOUSE.eave - 102 + r * 18.6], [x + 27 + r * 19, HOUSE.eave - 6], [x + 24 + r * 19, HOUSE.eave - 6]], '#4a54a8');
  form(ctx, [[x + 1, HOUSE.eave - 10], [x + 8, HOUSE.eave - 98], [x + 20, HOUSE.eave - 100], [x + 14, HOUSE.eave - 10]], P.g2);
  ctx.restore();
}

const SHELF = 800;
/** The board that hangs beside the clock: it says how often, then it turns over and says how much faster */
function board(ctx, t, s, lamp) {
  const u = lin(s.w('more than five') + 0.1, s.w('more than five') + 0.62, t);
  const [x, y, w, h] = [1390, 292, 720, 356];
  const sway = 0.008 * Math.sin(t * 1.7) + 0.012 * ring(t - s.w('minutes'), 2, 2);
  const face = Math.cos(Math.PI * s2(u));
  const high = Math.max(0.03, Math.abs(face));
  const drop = spring(t - s.w('between') - 0.12, 1.5, 5.5); // it comes down on its chains
  if (drop <= 0) return;
  ctx.save();
  ctx.translate(0, -620 * (1 - drop));
  ctx.translate(x, 60);
  ctx.rotate(sway);
  ctx.translate(-x, -60);
  for (const side of [-1, 1]) part(ctx, capsule([x + side * 280, -60], [x + side * 280, y - (h / 2) * high + 10], 4), GOLD, lamp);
  // like a blind: at first only the line with the months, it unrolls when the number comes
  const unrolled = mix(112, h, spring(t - s.w('roughly') + 0.34, 1.6, 7));
  const outline = plank(x - w / 2, y - (h / 2) * high, w, unrolled * high, 16);
  form(ctx, outline.map(([px, py]) => [px + 26, py + 30]), 'rgba(5,8,32,.5)');
  part(ctx, outline, matter('#ddd0c4', '#fff6e2', '#7d72b2', '#ffffff'), lamp, { edge: 0.02, wrap: 0.5, dark: 0.5, deep: 420 });
  part(ctx, plank(x - w / 2 - 14, y + (unrolled - h / 2) * high - 9, w + 28, 18, 9), WOOD.warm, lamp, { edge: 0.12 });
  ctx.translate(x, y);
  ctx.scale(1, high);
  ctx.beginPath();
  ctx.rect(-w / 2, -h / 2, w, unrolled - 9);
  ctx.clip();
  const ink = '#1b1f55';
  const rise = (word, dy = 0) => ({ a: at(t, word - 0.08, 0.25, s2), dy: 24 * (1 - at(t, word - 0.08, 0.45)) + dy });
  if (face > 0) {
    const [one, ten, year] = [rise(s.w('roughly')), rise(s.w('ten')), rise(s.w('january'))];
    label(ctx, 'JAN–JUN 2026', 0, -116 + year.dy, { size: 32, font: 'sans', weight: 700, sp: 6, align: 'center', color: '#8a4b2a', a: year.a });
    label(ctx, 'ONE EVERY', 0, -28 + one.dy, { size: 84, align: 'center', color: ink, a: one.a });
    label(ctx, '≈ 10 MIN', 0, 128 + ten.dy, { size: 176, align: 'center', color: ink, a: ten.a });
  } else {
    label(ctx, '> 5×', 0, 62, { size: 250, align: 'center', color: ink });
    label(ctx, 'THE PACE OF A YEAR EARLIER', 0, 134, { size: 32, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#8a4b2a', a: at(t, s.w('pace') - 0.1, 0.3, s2) });
  }
  ctx.restore();
}
/** Last year's clock: the same thing, small, and it calls once */
function smallClock(ctx, t, s, lamp) {
  const come = xo(lin(s.r('4.04') - 0.1, s.r('4.04') + 0.7, t));
  if (come <= 0) return;
  const [x, y] = [1628, mix(300, 632, come)];
  const { small } = bandOf(s);
  const open = opening(t, [small]);
  ctx.save();
  ctx.beginPath();
  ctx.rect(1000, 466, 1000, 700); // it comes down from behind the board
  ctx.clip();
  part(ctx, capsule([x, 300], [x, y - 110], 3), GOLD, lamp);
  const swing = 0.34 * Math.sin((t - s.a) * 2.7);
  const bob = [x + Math.sin(swing) * 66, y + 80 + Math.cos(swing) * 66];
  part(ctx, capsule([x, y + 70], bob, 2.4), GOLD, lamp);
  part(ctx, oval(bob, 14), GOLD, lamp);
  part(ctx, [[x - 108, y - 56], [x, y - 136], [x + 108, y - 56]], ROOF, lamp);
  part(ctx, plank(x - 90, y - 56, 180, 122, 3), WALL, lamp);
  part(ctx, plank(x - 106, y - 63, 212, 12, 3), WOOD.warm, lamp);
  form(ctx, plank(x - 74, y - 38, 58, 78, 8), '#241c4c', orb(x - 45, y, 54, P.g2, 0.3 + 0.7 * open));
  halo(ctx, x - 45, y, 90, P.amber, 0.6 * open);
  if (open < 0.98) part(ctx, plank(x - 74, y - 38, 58 * (1 - open) + 1, 78, 4), WOOD.warm, lamp);
  dial(ctx, [x + 40, y + 2, 38], s2(lin(small - 0.12, small + 0.06, t)) + 2, 1, lamp);
  part(ctx, plank(x - 62, y + 48, 124, 42, 5), WOOD.warm, lamp, { edge: 0.04 });
  type(ctx, '2025', x, y + 79, { size: 29, font: 'sans', weight: 700, sp: 3, align: 'center' });
  ctx.restore();
}

/** 4.02 to 4.04 in full */
function clockwork(ctx, t, s, { house = true } = {}) {
  const lamp = [-300, -700];
  const calls = bandOf(s);
  kitchenWall(ctx);
  // the shadow of the clock on the wall
  form(ctx, [[HOUSE.left + 50, HOUSE.eave], [HOUSE.right + 90, HOUSE.eave - 70], [HOUSE.right + 90, HOUSE.foot + 70], [HOUSE.left + 60, HOUSE.foot + 70]], null, sh(HOUSE.right - 60, 500, HOUSE.right + 110, 560, '#050820', 0.62));
  halo(ctx, HOUSE.x, 520, 640, '#6f8bf0', 0.2, { grain: 0.4 });
  if (house) factory(ctx, t, s);
  board(ctx, t, s, lamp);
  // the shelf the cartons land on
  form(ctx, plank(980, SHELF + 84, 1100, 60), null, sh(0, SHELF + 84, 0, SHELF + 150, '#050820', 0.7));
  part(ctx, plank(958, SHELF - 2, 1120, 88, 4), WOOD.night, lamp, { edge: 0.02, wrap: 0.3, dark: 0.5, deep: 200 });
  form(ctx, plank(958, SHELF - 2, 1120, 7), '#aab8f4');
  source(ctx, ['IDC (VIA ROBOTICS & AUTOMATION NEWS)', 'HUMANOID SHIPMENTS JAN–JUN 2026'], 1010, SHELF + 36, { a: at(t, s.r('4.03') - 0.2, 0.5, s2) });
  smallClock(ctx, t, s, lamp);
  // first sentence: the cartons move on, one place with every call. Then the shelf is empty, and both clocks fill it
  const away = s2(lin(s.r('4.04') - 0.2, s.r('4.04') + 0.55, t));
  if (away < 1) calls.slow.forEach((call, i) => {
    const next = calls.slow.slice(i + 1).reduce((sum, later) => sum + s2(lin(later - 0.34, later - 0.04, t)), 0);
    const come = s2(lin((calls.slow[i - 1] ?? s.a - 1) + 0.8, (calls.slow[i - 1] ?? s.a - 1) + 1.05, t));
    if (come <= 0) return;
    const x = 1080 + next * 178 + 1300 * away - 230 * (1 - come); // it comes out from behind the clock
    if (x > W + 120) return;
    ctx.save();
    ctx.beginPath();
    if (away > 0 || i > 0 || t > calls.slow[1]) ctx.rect(t < call + 0.5 && t > call - 0.2 ? -100 : 966, -100, 3000, 2000);
    else ctx.rect(-100, -100, 3000, 2000);
    ctx.clip();
    delivery(ctx, t, call, [HOUSE.door[0], HOUSE.door[1] - 2], 150, [x, SHELF], 146, lamp);
    ctx.restore();
  });
  // second sentence: a stack of five follows them out from behind the clock, and one single carton comes for the small one
  const spots = [[1052, 0], [1202, 0], [1352, 0], [1127, 1], [1277, 1]];
  const follow = xo(lin(s.r('4.04') - 0.1, s.r('4.04') + 0.6, t));
  if (follow > 0) {
    ctx.save();
    ctx.beginPath();
    const flying = calls.quick.some((call) => t > call - 0.2 && t < call + 0.6);
    ctx.rect(flying ? -100 : 966, -100, 3000, 2000);
    ctx.clip();
    calls.quick.forEach((call, i) => delivery(ctx, t, call, [HOUSE.door[0], HOUSE.door[1] - 2], 150, [spots[i][0] - 520 * (1 - follow), SHELF - spots[i][1] * 122], 144, lamp));
    ctx.restore();
    const come = xo(lin(calls.small - 0.9, calls.small - 0.3, t));
    if (come > 0) delivery(ctx, t, calls.small, [1583, 672], 84, [1812 + 260 * (1 - come), SHELF], 122, lamp);
  }
}

/** The folds of the popcorn become roofs, its middle the walls, and the stove sinks away below */
const cornToFactory = (next) => ({
  k: 'fn', lead: 0.12, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = q4(lin(0, 0.82, u));
    clockwork(ctx, t, next.s, { house: false });
    const [cx, cy] = CLUES.one;
    const middle = [mix(cx, HOUSE.x, v), mix(cy, 520, v)];
    const size = mix(1, 2.1, v);
    scaled(ctx, middle[0] - cx * size, middle[1] - cy * size + 2700 * v ** 2.2, size, (c) => { // so far down that not even the light of the window is left
      c.save();
      c.globalAlpha *= 1 - lin(0.02, 0.4, v);
      if (v < 0.4) kitchenWall(c);
      c.restore();
      stove(c, t, s, { first: false });
    });
    const grown = mix(1, 2.3, s2(lin(0, 0.6, v)));
    factory(ctx, t, next.s, { corn: [...middle, CLUES.w * grown], u: lin(0.12, 1, u) });
    return undefined;
  },
});

// ── 4.05: bodies without minds ──
const HALL = { x: 0.3, h: 1.72, d: 5.4, yh: 470, f: 1500 };
/** The robot in front: his empty ear is where the disc belongs */
const HERO = { x: 1340, y: 2512, h: 2300, turn: -1 };
const HERO_EAR = [1382, 432, 92];
const STAND = [540, 520, 86];
const hallWall = () => memo('bodies wall', () => plate(W + 200, 700, (x, y) => 0.16 + 0.72 * Math.exp(-((Math.hypot((x - 700) / 900, (y - 420) / 420)) ** 2)), [[0, '#060924'], [0.4, '#101a58'], [0.75, '#22348c'], [1, '#3d56bc']], { grain: 0.26 }));
/** One body on its pallet as a kept picture: no light in the lens, a dark hole where the mind goes */
const bodyAt = (near) => art(`body without mind ${near}`, 420, 900, (c) => {
  part(c, plank(40, 868, 340, 26, 4), WOOD.warm, [-700, 200]);
  robotS(c, 210, 872, 820, { who: near ? SHELL.hall : SHELL.moon, lamp: [-900, 100], disc: false, eye: 0, light: { edge: 0.08, wrap: 0.4 } });
}, 0.8);
const hero = (ctx, t, spec, more = {}) => robotF(ctx, spec.x, spec.y, spec.h, { who: SHELL.day, turn: spec.turn, ...more });

/** share 0..1 = the disc is on its way from the test stand into his ear */
function bodies(ctx, t, s, { front = true } = {}) {
  const S = stage({ ...HALL, x: HALL.x + 0.12 * (t - s.a) });
  const still = stage({ ...HALL, x: HALL.x + 0.2 });
  ctx.drawImage(hallWall(), -100, -100);
  const wake = 0.42 + 0.12 * Math.sin(t * 5.1) * Math.sin(t * 2.3) + 0.5 * at(t, s.w('minds'), 0.5, s2);
  type(ctx, 'BODIES', 98, 262, { size: 250, color: '#8c9df0', a: at(t, s.w('bodies') - 0.1, 0.5, s2) });
  const floor = S.Y(0, 30);
  form(ctx, plank(-120, floor, W + 240, 1200 - floor), '#0a1142', sh(0, floor, 0, floor + 260, '#24358c', 0.7));
  halo(ctx, STAND[0], 960, 900, P.c2, 0.4 * wake, { flat: 0.24, grain: 0.6 });
  for (let row = 11; row >= 0; row--) {
    const Z = 2.2 + row * 2.3;
    const k = S.k(Z);
    const h = (900 / 820) * 1.72 * k;
    for (let i = -14; i < 15; i++) {
      const [x, y] = S.pt(i * 1.18 + (row % 2) * 0.35, 0, Z);
      if (x < -h || x > W + h) continue;
      if (row < 3 && Math.abs(still.pt(i * 1.18 + (row % 2) * 0.35, 0, Z)[0] - STAND[0]) < 0.5 * k) continue; // the test stand has its aisle, the same bodies are missing all the time
      ctx.drawImage(bodyAt(row < 4), x - (h * 420) / 1800, y - h * 0.97, (h * 420) / 900, h);
    }
    if (row) form(ctx, plank(-120, floor - 0.62 * h - 60, W + 240, 1300), 'rgba(9,15,60,.13)');
  }
  // the test stand with the only mind there is
  const go = q4(lin(s.w('ready') - 0.05, s.w('ready') + 0.52, t));
  const lamp = [STAND[0], STAND[1]];
  const steel = matter('#46539c', '#bfe6f6', '#141a50', '#ffffff');
  part(ctx, [[STAND[0] - 26, 660], [STAND[0] + 26, 660], [STAND[0] + 58, 1130], [STAND[0] - 58, 1130]], steel, lamp);
  part(ctx, limb(spline([[STAND[0] - 112, 470], [STAND[0] - 122, 560], [STAND[0] - 70, 645], [STAND[0], 668], [STAND[0] + 70, 645], [STAND[0] + 122, 560], [STAND[0] + 112, 470]], 30), [9, 14, 20, 14, 9], 60), steel, lamp, { edge: 0.1 });
  part(ctx, plank(STAND[0] - 176, 716, 352, 122, 10), matter('#d5cdd0', '#f1fbff', '#5d63a6', '#ffffff'), lamp, { edge: 0.03, wrap: 0.6 });
  type(ctx, 'MINDS', STAND[0], 810, { size: 92, align: 'center', color: '#141a50', sp: 4 });
  if (!front) return;
  hero(ctx, t, HERO, { lamp: [STAND[0], 560], disc: go >= 1, mind: go >= 1 ? 1 : 0, eye: lin(0.98, 1, go), light: { edge: 0.05, wrap: 0.42 } });
  if (go < 1) {
    const x = mix(STAND[0], HERO_EAR[0], go);
    const y = mix(STAND[1], HERO_EAR[1], go) - 150 * Math.sin(Math.PI * go);
    mindDisc(ctx, x, y, mix(STAND[2], 85, go), { on: clamp(wake + go), turn: 2.1 * go, squeeze: 1 - 0.4 * Math.sin(Math.PI * go), lamp: [960, -600] });
  }
}
/** The dial of last year's clock goes dark and is the hole in his head */
const dialToHole = () => ({
  k: 'fn', lead: 0.62, dur: 1.15,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, {
      a: [1668, 634, 38], b: HERO_EAR, m: [960, 520, 380],
      carrier(c, [x, y, r], v) {
        const dark = s2(lin(0.12, 0.42, v)) * (v < 0.56 ? 1 : 0);
        if (dark > 0) part(c, oval([x, y], r * dark, r * dark, 0, 80), SHELL.day.joint, [x - 900, y - 300], { edge: 0.04 });
        if (dark > 0) form(c, oval([x, y], r * 0.8 * dark, r * 0.8 * dark, 0, 80), '#060820');
      },
    });
  },
});

// ── 4.06, 4.07: four worlds, four aprons, one mind ──
const STRIP = 480;
const SOFFIT = 262;
export const MIND = { x: 960, y: 148, r: 104 };
const LINEN_APRON = matter('#e2d8d2', '#fffaf0', '#9a8fc0', '#ffffff');
const WORLDS = [
  { wall: ['#3a2450', '#7a4351', '#d98a55'], lamp: [120, 330], stain: ['#ffffff', '#c9bfe6'], counter: matter('#a3603f', '#ffd9a0', '#4a2a4c', '#fff3d0') },
  { wall: ['#4b4590', '#8d86c6', '#d6cdee'], lamp: [560, 330], stain: ['#e58a4c', '#a34f3e'], counter: null },
  { wall: ['#0b2546', '#16506a', '#3f8c9c'], lamp: [1060, 330], stain: ['#1b1a3a', '#0c0d28'], counter: matter('#2b4a8c', '#a9d0ea', '#0e1c4c', '#ffffff') },
  { wall: ['#2a1c58', '#5b3a80', '#b06a78'], lamp: [1560, 330], stain: ['#7a4630', '#4a2a2c'], counter: matter('#6a4f8e', '#ffd3a8', '#2c2560', '#fff0d0') },
];
const worldWall = (i) => memo(`world ${i}`, () => plate(STRIP, 1200, (x, y) => 0.12 + 0.95 * Math.exp(-((Math.hypot((x - 200) / 420, (y - 460) / 560)) ** 1.8)), WORLDS[i].wall.map((colour, k) => [k / 2, colour]), { grain: 0.26, seed: i }));
/** A spot as something wet leaves it: a soft lump that has run down a little, and the drops that flew off it */
const splash = (seed, r) => {
  const random = prng(530 + seed * 7);
  const [a, b, c] = [random() * 7, random() * 7, random() * 7];
  const lump = Array.from({ length: 40 }, (_, i) => {
    const around = (i / 40) * 2 * Math.PI;
    const long = r * (0.84 + 0.13 * Math.sin(2 * around + a) + 0.1 * Math.sin(3 * around + b) + 0.05 * Math.sin(5 * around + c));
    return [Math.cos(around) * long, Math.sin(around) * long * (Math.sin(around) > 0 ? 1.25 : 0.95)];
  });
  const drops = Array.from({ length: 4 }, () => {
    const [way, far, size] = [random() * 2 * Math.PI, 1.15 + 0.45 * random(), 0.07 + 0.11 * random()];
    return oval([Math.cos(way) * r * far, Math.sin(way) * r * far], r * size, undefined, 0, 16);
  });
  return [lump, ...drops];
};
const SPOTS = [[-38, -640, 40], [44, -560, 52], [-46, -470, 58], [52, -410, 36], [2, -690, 26]];
/** What happened to an apron so far: shown = how many of its five spots are there, left 1 → 0 = they run off upwards */
const stains = (i, shown, left) => (c, upper) => SPOTS.forEach(([x, y, r], k) => {
  const grown = xo(clamp(shown - k)) * left;
  if (grown <= 0.02) return;
  for (const outline of splash(i * 5 + k, r * grown)) form(c, upper(put(outline, [x * (i % 2 ? -1 : 1), y])), WORLDS[i].stain[0], sh(x - 30, y - 40, x + 40, y + 50, WORLDS[i].stain[1], 0.7));
});
/** What stands behind and before the robot in each of the four places. x = left edge of the strip */
const PLACES = [
  { // bakery: loaves on boards, dough under the pin
    arms: (beat) => ({ left: { to: [-92 + 26 * beat, -470], pose: 'closed' }, right: { to: [92 + 26 * beat, -470], pose: 'closed' } }),
    behind(c, x, lamp) {
      for (const [y, n] of [[420, 4], [560, 4]]) {
        part(c, plank(x + 18, y, 444, 14, 3), WOOD.warm, lamp);
        for (let k = 0; k < n; k++) if (k !== 1 && k !== 2) part(c, even([[x + 34 + k * 112, y], [x + 42 + k * 112, y - 40], [x + 80 + k * 112, y - 56], [x + 118 + k * 112, y - 38], [x + 124 + k * 112, y]], 50), matter('#c07a3c', '#ffdc9a', '#5a2f3c', '#fff0c8'), lamp);
      }
    },
    before(c, x, lamp, t, beat) {
      part(c, even([[x + 96, 776], [x + 120, 744], [x + 240, 732], [x + 360, 744], [x + 390, 776]], 60), matter('#f3e6cc', '#ffffff', '#a78fc2', '#ffffff'), lamp);
      part(c, capsule([x + 130 + 17 * beat, 730], [x + 350 + 17 * beat, 730], 19), WOOD.warm, lamp, { edge: 0.12 });
    },
  },
  { // a wall that gets a new colour
    arms: (beat) => ({ left: { to: [-190, -520], pose: 'closed' }, right: { to: [210, -850 + 55 * beat], pose: 'closed' } }),
    behind(c, x, lamp, t, beat) {
      form(c, [[x + 236, SOFFIT], [x + 480, SOFFIT], [x + 480, 1100], [x + 330, 1100], [x + 320, 560 + 40 * beat], [x + 236, 540 + 40 * beat]], '#e5955a', sh(x + 480, 1100, x + 260, 400, '#a34f5e', 0.7));
      for (const side of [0, 1]) part(c, capsule([x + 74 + side * 76, 330], [x + 30 + side * 164, 1100], 8), WOOD.warm, lamp);
      for (let k = 0; k < 6; k++) part(c, plank(x + 68 - k * 7, 420 + k * 104, 90 + k * 15, 13, 3), WOOD.warm, lamp);
    },
    before(c, x, lamp) {
      part(c, [[x + 30, 850], [x + 150, 850], [x + 136, 980], [x + 44, 980]], matter('#8f96c8', '#ffffff', '#3a4080', '#ffffff'), lamp);
      part(c, oval([x + 90, 850], 60, 15), matter('#e5955a', '#ffd9a0', '#a34f3e'), lamp);
    },
    tool(c, [x, y], lamp, beat) { // the roller: a grip in his fist, a bent wire, a wet sleeve
      const grip = y - 26;
      part(c, capsule([x - 4, y + 34], [x - 6, y + 74], 9), WOOD.warm, lamp, { edge: 0.12 });
      part(c, limb([[x, grip], [x + 2, grip - 16], [x + 30, grip - 22], [x + 32, grip - 52]], [5, 5, 5, 5], 40), IRON, lamp);
      form(c, plank(x - 116, grip - 66, 136, 48, 20), 'rgba(96,36,58,.4)');
      part(c, plank(x - 116, grip - 78, 136, 48, 8), matter('#f1e4d8', '#ffffff', '#a78fc2', '#ffffff'), lamp, { edge: 0.06 });
      form(c, plank(x - 104, grip - 78, 112, 48), '#c9623c', sh(x - 104, grip - 30, x - 104, grip - 84, '#ffb06c', 0.8));
      for (let k = 0; k < 4; k++) form(c, plank(x - 92 + k * 26 + 6 * beat, grip - 74, 5, 40, 2), 'rgba(120,40,52,.5)');
    },
  },
  { // workshop: a wheel on the hoist
    arms: (beat) => ({ left: { to: [-150, -520 + 26 * beat], pose: 'closed' }, right: { to: [150, -560 - 26 * beat], pose: 'closed' } }),
    behind(c, x, lamp) {
      for (let k = 0; k < 5; k++) part(c, capsule([x + 60 + k * 92, 320], [x + 60 + k * 92, 430 - 14 * k], 7), IRON, lamp, { edge: 0.12 });
      part(c, plank(x, 306, 480, 12), WOOD.dark, lamp);
      form(c, [[x - 10, 560], [x + 60, 470], [x + 420, 470], [x + 490, 560], [x + 490, 640], [x - 10, 640]], '#5a4a9a', sh(x, 470, x + 200, 640, '#a99bd8', 0.7));
    },
    before(c, x, lamp, t, beat) {
      const [cx, cy, turn] = [x + 240, 800, 0.35 * beat];
      part(c, oval([cx, cy], 142, 142, 0, 80), IRON, lamp, { edge: 0.05 });
      part(c, oval([cx, cy], 90, 90, 0, 70), matter('#a9b0d8', '#ffffff', '#4a5298', '#ffffff'), lamp);
      for (let k = 0; k < 5; k++) form(c, put(even([[-10, -26], [10, -26], [17, -74], [-17, -74]], 30), [cx, cy], turn + (k * 2 * Math.PI) / 5), '#141a50');
      part(c, oval([cx, cy], 20), GOLD, lamp);
    },
  },
  { // a kitchen counter, a cup, coffee
    arms: () => ({ left: { to: [-130, -470], pose: 'cup' }, right: { to: [120, -560], pose: 'closed' } }),
    behind(c, x, lamp) {
      part(c, plank(x + 24, 446, 430, 13, 3), WOOD.warm, lamp);
      for (const k of [0, 1, 3]) cup(c, x + 66 + k * 112, 446, 54, { lamp, coffee: 0 });
      form(c, plank(x + 300, 520, 150, 190, 8), '#23245c', sh(x + 300, 520, x + 400, 640, '#6a4f9a', 0.6));
    },
    before(c, x, lamp, t) {
      cup(c, x + 176, 780, 84, { lamp });
      steam(c, x + 176, 700, 130, t, { strength: 0.8 });
      part(c, even([[x + 278, 780, 1], [x + 290, 660], [x + 310, 632], [x + 380, 632], [x + 398, 660], [x + 412, 780, 1]], 60, 0.4), matter('#8a7a9c', '#ffe9b8', '#2c2a5c', '#ffffff'), lamp);
      part(c, plank(x + 306, 616, 80, 18, 8), IRON, lamp);
    },
  },
];
const ROBOT = { y: 1034, h: 690 };
const arrivals = (s) => [s.w('robots', 0), s.w('make'), s.w('better'), s.w('brain')].map((word, i) => word + [0.5, 0.35, 0.3, 0.12][i]);
/** One strip. body = the robot stands in it */
function world(ctx, i, t, s, { body = true } = {}) {
  const x = i * STRIP;
  const { lamp, counter } = WORLDS[i];
  const beat = Math.sin(t * [5.2, 3.1, 4.3, 1.6][i] + i);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, -120, STRIP, 1400);
  ctx.clip();
  ctx.drawImage(worldWall(i), x, 0);
  halo(ctx, ...lamp, 380, P.amber, i === 2 ? 0.25 : 0.4, { grain: 0.4 });
  PLACES[i].behind(ctx, x, lamp, t, beat);
  ctx.restore();
  const shown = 5 * lin(s.r('4.06') + 1.7 + i * 0.16, s.r('4.06') + 3 + i * 0.16, t);
  const left = 1 - s2(lin(s.r('4.07') - 0.1 + i * 0.14, s.r('4.07') + 0.75 + i * 0.14, t));
  const wears = { apron: LINEN_APRON, dressed: stains(i, shown, left), mind: 1, lamp, light: { wrap: 0.4 } };
  const hands = body && hero(ctx, t, { x: x + 240, y: ROBOT.y, h: ROBOT.h, turn: 0.25 * Math.sin(t * 0.8 + i * 2) }, { ...wears, ...PLACES[i].arms(beat), nod: 8 });
  if (hands) PLACES[i].tool?.(ctx, hands.right, lamp, beat);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, -120, STRIP, 1400);
  ctx.clip();
  if (counter) part(ctx, plank(x - 10, 778, 500, 420), counter, lamp, { edge: 0.02, wrap: 0.4, dark: 0.5 });
  if (counter) part(ctx, plank(x - 10, 770, 500, 24, 4), counter, lamp, { edge: 0.2 });
  PLACES[i].before(ctx, x, lamp, t, beat);
  ctx.restore();
  return wears;
}
/** The post i = 1, 2, 3 between two rooms */
function post(ctx, i) {
  part(ctx, plank(i * STRIP - 9, SOFFIT, 18, 1000), WOOD.dark, [i < 2.5 ? 0 : W, 500], { edge: 0.1 });
}
/** The beam above the four rooms with the one mind in it. posts = with the three posts it stands on */
function soffit(ctx, t, s, { mind = true, posts = true } = {}) {
  form(ctx, plank(-120, -120, W + 240, SOFFIT + 120), '#0a1040', sh(0, SOFFIT + 10, 0, 120, '#050820', 0.75));
  part(ctx, plank(-120, SOFFIT - 12, W + 240, 16), WOOD.dark, [960, 100], { edge: 0.1 });
  if (posts) for (let i = 1; i < 4; i++) post(ctx, i);
  const told = s.r('4.07');
  if (t > told - 0.4) {
    const word = (text, start, x, align) => {
      const u = xo(lin(start - 0.1, start + 0.4, t));
      if (u <= 0) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 40, W, 172);
      ctx.clip();
      type(ctx, text, x, 200 + 150 * (1 - u), { size: 158, align, color: P.cream });
      ctx.restore();
    };
    word('A BETTER', s.w('better'), 786, 'right');
    word('BRAIN', s.w('brain'), 1134, 'left');
  }
  if (mind) theMind(ctx, t, s);
}
/** How much the disc has learned, 0..1, one ring for each of the four */
const learned = (t, s) => arrivals(s).reduce((sum, start) => sum + 0.25 * bk(lin(start, start + 0.3, t), 2), 0);
function theMind(ctx, t, s) {
  const share = learned(t, s);
  platter(ctx, MIND.x, MIND.y, MIND.r * mix(0.42, 1, share), { on: mix(0.25, 1, share), turn: t * 0.3, rings: Math.round(share * 4) });
}
/** The four streams: what the aprons know runs up into the disc */
function streams(ctx, t, s) {
  arrivals(s).forEach((end, i) => {
    const start = s.r('4.07') - 0.05 + i * 0.12;
    const [head, tail] = [s2(lin(start, end, t)), s2(lin(start + 0.35, end + 0.35, t))];
    if (head <= 0 || tail >= 1) return;
    const x = i * STRIP + 240;
    const side = i < 2 ? 1 : -1;
    const line = spline([[x + side * 20, 640], [x + side * 120, 560], [x + side * 158, 430], [x + side * 150, 300], [mix(x, MIND.x, 0.6), 226], [MIND.x - side * 40, MIND.y + 20]], 60);
    const piece = line.slice(Math.floor(tail * 58), Math.max(Math.floor(tail * 58) + 2, Math.ceil(head * 60) + 1));
    const [ground, dark] = WORLDS[i].stain;
    part(ctx, limb(piece, [5, 15, 19, 24], 50), matter(ground, i === 2 ? '#8f9ae0' : '#ffffff', dark, '#ffffff'), [x, 100], { edge: 0.2 });
  });
}
function worlds(ctx, t, s) {
  for (let i = 0; i < 4; i++) world(ctx, i, t, s);
  soffit(ctx, t, s, { mind: false });
  streams(ctx, t, s);
  theMind(ctx, t, s);
}
/** The robot with the new mind stays and puts an apron on. The four rooms come up behind him */
const intoTheWorld = (next) => ({
  k: 'fn', lead: 0.32, dur: 1.45,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const v = s2(lin(0.02, 0.86, u));
    bodies(ctx, t, s, { front: false });
    const rise = (i) => 1240 * (1 - xo(lin(0.08 + i * 0.1, 0.62 + i * 0.12, u)));
    let wears;
    for (let i = 3; i >= 0; i--) {
      ctx.save();
      ctx.translate(0, rise(i));
      const got = world(ctx, i, t, next.s, { body: i > 0 });
      if (i === 0) wears = got;
      ctx.restore();
    }
    ctx.save();
    ctx.translate(0, -1300 * (1 - xo(lin(0.3, 0.95, u)))); // its posts are long
    soffit(ctx, t, next.s);
    ctx.restore();
    const there = { x: 240, y: ROBOT.y, h: ROBOT.h, turn: 0.25 * Math.sin(t * 0.8) };
    const here = Object.fromEntries(['x', 'turn'].map((key) => [key, mix(HERO[key], there[key], v)]));
    here.h = Math.exp(mix(Math.log(HERO.h), Math.log(there.h), v));
    here.y = mix(HERO.y - 0.902 * HERO.h, there.y - 0.902 * there.h, v) + 0.902 * here.h; // his head leads
    const beat = Math.sin(t * 5.2);
    const lamp = [mix(STAND[0], wears.lamp[0], v), mix(560, wears.lamp[1], v)];
    const reach = lin(0.35, 1, u);
    const rest = { left: { to: [-148, -396] }, right: { to: [148, -396] } }; // as they hang without a task
    const goal = PLACES[0].arms(beat);
    const arms = Object.fromEntries(['left', 'right'].map((side) => [side, { ...goal[side], pose: reach > 0.6 ? 'closed' : 'rest', to: goal[side].to.map((value, axis) => mix(rest[side].to[axis], value, s2(reach))) }]));
    const tied = s2(lin(0.3, 0.72, u));
    const apron = (c, upper) => { // it is pulled up from below
      c.save();
      c.beginPath();
      c.rect(-300, mix(-320, -760, tied), 600, 900);
      c.clip();
      part(c, upper(APRON), LINEN_APRON, lampFor(lamp, here.x, here.y, here.h / 1000), { edge: 0.04, wrap: 0.3 });
      c.restore();
    };
    hero(ctx, t, here, { lamp, mind: 1, eye: 1, nod: 8 * v, light: { edge: 0.05, wrap: 0.42 }, ...arms, dressed: apron });
    if (rise(0) < 400) { // his table stands in front of him
      ctx.save();
      ctx.translate(0, rise(0));
      ctx.beginPath();
      ctx.rect(0, 0, STRIP - 9, 1300); // the post stands in front
      ctx.clip();
      part(ctx, plank(-10, 778, 500, 420), WORLDS[0].counter, WORLDS[0].lamp, { edge: 0.02, wrap: 0.4, dark: 0.5 });
      part(ctx, plank(-10, 770, 500, 24, 4), WORLDS[0].counter, WORLDS[0].lamp, { edge: 0.2 });
      PLACES[0].before(ctx, 0, WORLDS[0].lamp, t, beat);
      ctx.restore();
    }
    return undefined;
  },
});
const APRON = even([[-52, -730, 1], [52, -730, 1], [66, -640], [92, -560], [100, -470], [106, -330, 1], [-106, -330, 1], [-100, -470], [-92, -560], [-66, -640]], 90, 0.4);

export { post, soffit, world };
export default (T, onwards) => [
  { id: '4.01', pre: T.G('two clues') - T.MR(2), draw(ctx, t, s) { kitchenWall(ctx); stove(ctx, t, s); }, out: cornToFactory },
  { id: '4.02', draw: clockwork, out: dialToHole },
  { id: '4.05', draw: bodies, out: intoTheWorld },
  { id: '4.06', draw: worlds, out: onwards },
];
