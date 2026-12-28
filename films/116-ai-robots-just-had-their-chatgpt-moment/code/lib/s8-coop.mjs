// 8.09 to 8.11: the henhouse whose pecking order is turned upside down, the golden box that goes first, and the two workplaces: one lever for ever, and a corridor where every room is another mess.
import { art, bk, clamp, even, form, H, halo, kf, limb, lin, mix, orb, osc, P, personS, prng, rgba, ring, s2, scaled, sh, spline, type, W, xi } from '../../../../bausatz/index.mjs';
import { blend, BOX, capsule, coil, coilOut, COIL, handS, lampFor, lunchbox, matter, other, oval, part, plank, put, robotS, ROBOT_STRIDE, SHELL } from './signs.mjs';
import { armsOf, armTo, around, embossed, puffs } from './s6.mjs';
import { settled } from './hook-parts.mjs';
import { dayBox, DAYS_LEAVE } from './s8-line.mjs';
import { APRICOT, backWall, inside, LEAF, lies, LINEN8, PLUM, SOOT, sunPatch, through8, TIMBER, TIMBER_DARK, TIN } from './s8.mjs';

const EVENING = [330, 250];
const STRAW = matter('#d9a24e', '#ffe9a6', '#8a5538', '#fff6d0');

// ── a hen ──
const HENS = [
  matter('#efe0cf', '#fffaf0', '#9d7fa6', '#ffffff'), matter('#b8694c', '#ffd49a', '#51284e', '#fff0c8'), matter('#6b4a86', '#e0b0b8', '#2f1f55', '#ffe0c8'),
  matter('#4e5c96', '#c4c4ea', '#1f2858', '#eef2ff'), matter('#c98a5a', '#ffe2b0', '#6d3f52', '#fff6dc'), matter('#8e5170', '#f0b48a', '#432a5e', '#ffe0b8'),
];
const HEN = even([[-40, -40], [-62, -66], [-74, -98, 1], [-52, -92], [-34, -78], [-6, -74], [14, -88], [24, -108], [40, -112], [50, -98], [48, -74], [48, -48], [36, -20], [8, -6], [-22, -14]], 130, 0.5);
const WING = even([[18, -58], [2, -66], [-24, -60], [-46, -44, 1], [-34, -38], [-38, -30, 1], [-20, -26], [4, -30], [18, -42]], 80, 0.5);
const COMB = even([[22, -108, 1], [20, -122], [28, -116], [32, -128], [38, -117], [46, -124], [46, -108, 1]], 60, 0.4);
/** x, y = the bar between its feet, w = its length in px, looks to the right. peck 0..1 = the head goes down to the front, flap −1..1 = how the wing stands, stretch 0..1 = its body hangs away from the bar */
function hen(ctx, x, y, w, { light, lamp, flip = false, peck = 0, flap = 0, stretch = 0, angle = 0 }) {
  const size = w / 124;
  const at = lampFor(lamp, x, y, size, angle, flip);
  scaled(ctx, x, y, size, (c) => {
    for (const leg of [-8, 10]) part(c, limb([[leg, -16 - 14 * stretch], [leg + 3, -8], [leg + 1, 2]], [3.4, 2.4, 2.6], 24), STRAW, at);
    c.translate(0, -20 * stretch);
    const lean = 0.5 * peck;
    const body = put(HEN, [0, 0], lean);
    part(c, put(COMB, [0, 0], lean), matter('#e08a3e', '#ffd48a', '#8a4a3a', '#fff0c0'), at);
    part(c, body, light, at, { edge: 0.05, wrap: 0.42 });
    part(c, put([[49, -98], [67, -90], [49, -84]], [0, 0], lean), STRAW, at);
    form(c, put(oval([37, -97], 3.6), [0, 0], lean), '#1a1240');
    form(c, put(oval([36, -98.4], 1.2), [0, 0], lean), '#fff6e0');
    part(c, put(WING.map(([px, py]) => [px - 16, py + 52]), [16, -52], lean + 1.5 * flap, 1 + 0.2 * Math.abs(flap)), { ...light, ground: light.dark, lit: light.ground }, at, { edge: 0.06, wrap: 0.5 });
  }, angle, flip);
}

// ── 8.09: the henhouse on its axle ──
const HUB = [960, 474];
const GROWN = 1.1; // px per unit of the house
const NEST = { y: 250, w: 118, pitch: 134 }; // the row of nests, in units of the house whose middle is the axle
const ROOSTS = [{ y: -84, half: 118, hens: [[0, 226, 0]] }, { y: 34, half: 212, hens: [[-96, 156, 1], [96, 156, 2]] }, { y: 138, half: 300, hens: [[-190, 124, 3], [0, 124, 4], [190, 124, 5]] }];
const HOUSE = [[-350, 262], [-350, -92], [0, -372], [350, -92], [350, 262]];
const field = () => art('station 8 evening field', W + 200, H + 200, (c) => {
  backWall(c,'station 8 evening sky', (x, y) => 0.24 + 0.86 * around(EVENING[0] + 100, 640, 1000, 0.62, 1.5)(x, y), APRICOT);
  c.translate(100, 100);
  form(c, oval([250, 560], 92), '#fff0c0');
  halo(c, 250, 560, 420, P.amber, 0.7);
  form(c, [[-120, 640], [300, 560], [760, 628], [1240, 556], [1700, 610], [2060, 560], [2060, 1200], [-120, 1200]], '#93566f', sh(100, 560, 1500, 900, '#e29a6b', 0.7));
  const random = prng(41);
  for (let i = 0; i < 17; i++) { // poplars and hedges far away
    const x = 620 + i * 86 + random() * 40;
    const tall = 40 + 70 * random();
    form(c, oval([x, 604 - tall * 0.4], 13 + 9 * random(), tall * 0.62), '#6a3f66');
  }
  form(c, [[-120, 780], [500, 716], [1200, 742], [2060, 690], [2060, 1200], [-120, 1200]], '#5c3363', sh(-100, 700, 1100, 1000, '#c37a62', 0.75));
  for (let i = 0; i < 240; i++) { // grass
    const [x, y] = [random() * 2000 - 60, 772 + 330 * random() ** 0.8];
    const tall = 10 + (y - 740) * 0.09;
    form(c, [[x - 2.4, y], [x + 2.4, y], [x + 7 * random(), y - tall]], random() < 0.5 ? '#3a2152' : '#d98f62');
  }
}, 1);
function nest(ctx, x, y, w, lamp, straw = 1) {
  part(ctx, plank(x - w / 2, y - 0.62 * w, w, 0.62 * w, 5), { ...TIMBER_DARK, ground: '#2d1c46', lit: '#5a3a58' }, lamp, { edge: 0.02 });
  if (straw > 0) {
    ctx.save();
    ctx.globalAlpha *= straw;
    part(ctx, even([[x - w * 0.42, y - w * 0.2], [x - w * 0.2, y - w * 0.34], [x, y - w * 0.27], [x + w * 0.24, y - w * 0.35], [x + w * 0.42, y - w * 0.2], [x + w * 0.4, y - 6, 1], [x - w * 0.4, y - 6, 1]], 70, 0.5), STRAW, lamp, { edge: 0.08 });
    for (let i = 0; i < 9; i++) form(ctx, capsule([x + w * (-0.36 + i * 0.09), y - w * 0.26], [x + w * (-0.42 + ((i * 7) % 9) * 0.1), y - w * (0.08 + 0.03 * (i % 3))], 1.5), i % 2 ? '#fff0b4' : '#a86a3e');
    ctx.restore();
  }
  part(ctx, plank(x - w / 2 - 4, y - w * 0.17, w + 8, w * 0.17, 3), TIMBER, lamp, { edge: 0.06 });
}
/** How far the house has turned, in radians, and how fast. It goes over slowly at first, falls through and swings out */
const tipping = (t, s) => {
  const from = s.w('upside') - 0.12;
  return t < from + 0.78 ? Math.PI * lin(from, from + 0.78, t) ** 2.1 : Math.PI + 0.13 * Math.exp(-3.2 * (t - from - 0.78)) * Math.sin(9 * (t - from - 0.78));
};
function henhouse(ctx, t, s) {
  ctx.drawImage(field(), -100, -100);
  const lamp = EVENING;
  const angle = tipping(t, s);
  const over = s2(lin(0.9, 2.6, angle)); // 1 = everybody hangs
  lies(ctx, [[720, 918], [1240, 918], [1900, 1000], [1380, 1000]], 0.4);
  for (const side of [-1, 1]) part(ctx, limb([[HUB[0] + side * 26, HUB[1] - 20], [HUB[0] + side * 150, 700], [HUB[0] + side * 226, 930]], [20, 23, 26], 40), TIMBER_DARK, lamp, { edge: 0.06 });
  const at = lampFor(lamp, ...HUB, GROWN, angle);
  const loose = t > s.b - 0.42 ? [1, 3] : []; // the way out carries them on
  scaled(ctx, ...HUB, GROWN, (c) => {
    part(c, HOUSE, matter('#6a3a5a', '#e39a6c', '#1d1540', '#ffd9a0'), at, { edge: 0.01, wrap: 0.62, dark: 0.6 });
    for (let y = -270; y < 250; y += 58) { // the boards of its back wall
      const half = y < -92 ? 350 * ((y + 372) / 280) : 350;
      form(c, plank(-half + 6, y, 2 * half - 12, 4), rgba('#1d1540', 0.45));
    }
    part(c, plank(-350, 252, 700, 24, 4), TIMBER, at, { edge: 0.05 });
    for (let i = 0; i < 5; i++) if (!loose.includes(i)) nest(c, (i - 2) * NEST.pitch, NEST.y, NEST.w, at, 1 - s2(lin(1.4, 2.6, angle)));
    // the order: one on top, two below, three below them
    const pecks = [s.w('pecking') - 0.08, s.w('order') - 0.14];
    ROOSTS.forEach(({ y, half, hens }, tier) => {
      part(c, capsule([-half, y + 5], [half, y + 5], 8), TIMBER, at, { edge: 0.12 });
      for (const [x, w, kind] of hens) {
        const peck = tier < 2 ? Math.max(...[0, 0.24].map((late) => Math.sin(Math.PI * lin(pecks[tier] + late, pecks[tier] + late + 0.24, t)))) : 0;
        const flutter = over * Math.sin(t * 23 + kind * 1.9) * (0.35 + 0.65 * Math.exp(-1.2 * Math.max(0, t - s.w('down'))));
        const duck = tier > 0 ? 0.5 * Math.sin(Math.PI * lin(pecks[tier - 1] + 0.08, pecks[tier - 1] + 0.5, t)) : 0;
        hen(c, x, y - 3, w, { light: HENS[kind], lamp: at, flip: x > 0, peck: Math.max(peck, 0.28 * duck), flap: 0.12 * duck + 0.62 * flutter + 0.03 * osc(t, 1, kind), stretch: 1.1 * over - 0.3 * duck, angle: 0.1 * over * osc(t, 1, kind * 2, 3) });
      }
    });
    for (const side of [-1, 1]) {
      part(c, plank(side * 350 - 13, -100, 26, 376, 5), TIMBER, at, { edge: 0.06 });
      part(c, [[side * -6, -404], [side * 404, -80], [side * 382, -52], [side * -6, -358]], matter('#93456a', '#ffb98a', '#3a1c4e', '#ffe6c0'), at, { edge: 0.05 });
    }
    part(c, plank(-15, -15, 30, 30, 5), SOOT, at, { edge: 0.12 }); // the axle it hangs on
  }, angle);
  // what falls out: straw and feathers
  const drop = s.w('upside') + 0.42;
  const random = prng(97);
  for (let i = 0; i < 64; i++) {
    const [px, late, slow, kind] = [random() * 2 - 1, random() * 0.4, random(), i % 3];
    const since = t - drop - late;
    if (since <= 0) { random(); continue; }
    const feather = kind === 0;
    const y = HUB[1] - 230 + 160 * random() + (feather ? 210 * since + 24 * Math.sin(since * 5 + i) : 160 * since + 1100 * since * since);
    if (y > 1140) continue;
    const x = HUB[0] + px * 320 + (feather ? 90 * Math.sin(since * 2.6 + i) : px * 170 * since);
    if (feather) part(ctx, put(even([[-26, 0, 1], [-8, -9], [16, -7], [26, 0, 1], [14, 6], [-8, 7]], 50), [x, y], 0.8 * Math.sin(since * 4 + i), 0.8 + 0.6 * slow), HENS[[0, 0, 3, 4][i % 4]], lamp, { edge: 0.1 });
    else form(ctx, capsule([x - 14, y - 6 * slow], [x + 14, y + 8 * slow], 2.2), i % 2 ? '#ffe9a6' : '#c98a45');
  }
  // one finger is enough
  const push = s.w('upside') - 0.12;
  const eave = put([[372, -106]], HUB, Math.min(angle, 0.62), GROWN)[0];
  const leave = xi(lin(push + 0.5, push + 1.05, t));
  const come = s2(lin(push - 0.75, push - 0.05, t));
  handS(ctx, eave[0] + 128 + 760 * (1 - come) + 760 * leave, eave[1] - 26 - 60 * (1 - come) + 120 * leave, 1.75, { who: SHELL.day, pose: 'point', angle: 0.18 + 0.25 * Math.min(angle, 0.62), flip: true, lamp, arm: 900, armR: [38, 66] });
}

// ── 8.10: the golden box and the battered one ──
const SEATS = { gold: 520, worn: 1400, y: 704, w: 400 };
const BULLION = matter('#dca04a', '#fff0b4', '#7f4a3a', '#fffdf0');
const COINS = [[-26, 4], [-9, 0], [9, 5], [25, 2], [-18, -9], [1, -12], [18, -8], [-6, -21], [9, -20]];
const bench = () => art('station 8 bench', W + 200, 520, (c) => {
  const lamp = [430, -500];
  c.translate(100, 100);
  part(c, plank(-90, -26, W + 180, 60, 6), matter('#c07f5a', '#ffe0a8', '#6d4052', '#fff6dc'), lamp, { edge: 0.02, wrap: 0.3 });
  part(c, plank(-60, 34, W + 120, 170, 4), TIMBER, [430, -900], { edge: 0.02, wrap: 0.36 });
  for (const [x, y, long] of [[90, 62, 320], [700, 78, 470], [1240, 58, 300], [1500, 176, 380], [160, 184, 520]]) form(c, plank(x, y, long, 3, 1.5), rgba('#51305a', 0.4));
  for (const x of [120, 900, 1690]) part(c, plank(x, 204, 96, 260), TIMBER_DARK, lamp, { edge: 0.05 });
}, 1);
const yard = () => art('station 8 yard', W + 200, H + 200, (c) => {
  backWall(c,'station 8 yard sky', (x, y) => 0.12 + 0.95 * around(560, 560, 900, 0.7, 1.4)(x, y), APRICOT);
  c.translate(100, 100);
  form(c, [[-120, 470], [240, 470], [240, 380], [330, 440], [330, 380], [420, 440], [420, 380], [510, 440], [510, 470], [980, 500], [1080, 500], [1080, 330], [1130, 330], [1130, 500], [1240, 500], [1240, 410], [1560, 410], [1560, 520], [2060, 480], [2060, 1200], [-120, 1200]], '#a8647a', sh(500, 300, 1600, 700, '#5c3363', 0.5), sh(0, 440, 0, 700, '#e29a6b', 0.6));
  form(c, [[-120, 640], [700, 600], [1300, 640], [2060, 590], [2060, 1200], [-120, 1200]], '#7c4866', sh(300, 600, 900, 1000, '#d98f62', 0.6));
}, 1);
/** What stands above the opening of the battered box, in units of the box. Every time something else */
const SURPRISES = [
  (c, up, t, lamp) => {
    if (up <= 0) return;
    const top = [-24 - 5 * up, -58 * up];
    coil(c, [-16, 2], top, 10, { turns: 5, wire: 3.4, light: COIL.gold, lamp });
    part(c, put(plank(-13, -5.4, 26, 6, 3), top, Math.atan2(top[1] - 2, top[0] + 16) + Math.PI / 2), TIN, lamp); // the plate it carries
  },
  (c, up, t, lamp) => { if (up > 0) hen(c, 8, 30 - 38 * up, 62, { light: HENS[0], lamp, flip: true, flap: 0.5 * Math.sin(t * 24) }); },
  (c, up, t, lamp) => {
    if (up <= 0) return;
    const open = 0.2 + 0.8 * up;
    part(c, capsule([34, 6], [46, -52 * up], 1.5), SOOT, lamp);
    c.save();
    c.translate(46, -52 * up);
    c.rotate(0.22);
    const canopy = (share) => even([[-34 * share, 10, 1], [-28 * share, -10], [0, -26], [28 * share, -10], [34 * share, 10, 1], [20 * share, 4], [11 * share, 10, 1], [0, 4], [-11 * share, 10, 1], [-20 * share, 4]], 90, 0.4);
    part(c, canopy(open), LEAF, lamp, { edge: 0.06 });
    part(c, canopy(open * 0.36), { ...LEAF, ground: '#d8c48a', lit: '#fff6d0' }, lamp, { edge: 0.05 });
    c.restore();
  },
];
function twoBoxes(ctx, t, s) {
  ctx.drawImage(yard(), -100, -100);
  halo(ctx, 460, 460, 560, P.amber, 0.4);
  const lamp = [430, 60];
  const go = s.w('may go');
  const grab = go + 0.05;
  const away = xi(lin(grab + 0.32, s.w('one that') + 0.62, t));
  const [gx, wx] = [SEATS.gold, SEATS.worn];
  const strike = [s.w('repeats') - 0.02, s.w('repeats') + 0.42, s.w('repeats') + 0.84]; // the lid does the very same thing again and again
  const tick = Math.max(0, ...strike.map((at) => Math.sin(Math.PI * lin(at, at + 0.26, t))));
  const riches = bk(lin(s.w('well') - 0.12, s.w('well') + 0.2, t), 1) * (1 - s2(lin(strike[0] - 0.34, strike[0] - 0.1, t)));
  const open = clamp(0.66 * riches + 0.3 * tick);
  const rattle = 3.5 * Math.sin(t * 41) * (0.35 + 0.65 * Math.max(0, Math.sin(t * 5.2)));
  const bursts = [s.w('little') + 0.12, s.w('different') - 0.1, s.w('every day') - 0.1];
  const burst = Math.max(0, ...bursts.map((at) => (t > at ? ring(t - at, 3, 5) : 0)));
  const lifted = -150 * s2(lin(grab + 0.14, grab + 0.5, t));
  const box = [gx - 1150 * away, SEATS.y + lifted - 60 * Math.sin(Math.PI * away)];
  const face = t < grab ? 0 : 0.05 * Math.sin((t - grab) * 7) * Math.exp(-2 * (t - grab));

  ctx.drawImage(bench(), -100, SEATS.y - 100);
  lies(ctx, [[gx - 190, SEATS.y + 4], [gx + 210, SEATS.y + 4], [gx + 250, SEATS.y + 24], [gx - 150, SEATS.y + 24]], 0.42 * clamp(1 + lifted / 130));
  const landed = s.a + 0.35; // until then both of them are still falling
  const thud = t > landed ? Math.exp(-9 * (t - landed)) : 0;
  if (t > landed) {
    lunchbox(ctx, ...box, SEATS.w, { light: BULLION, lamp, open, angle: face, squash: 0.7 * thud, shadow: 0, inside: (c) => {
      for (const [px, py] of COINS) part(c, oval([px, py + 6], 11, 9), BULLION, [-40, -200], { edge: 0.16 });
      halo(c, 0, -8, 52, P.g1, 0.55 * open, { grain: 0.2 });
    } });
  }
  // the robot that comes for the golden one
  const step = s2(lin(go - 1.15, go - 0.1, t));
  const rx = mix(-560, 120, step) - 1150 * away;
  const [grip, floor, tall] = [[box[0] - 6, box[1] - 398], 1430, 1500];
  const reach = s2(lin(go - 0.5, grab, t));
  const over = [((grip[0] - rx) * 1000) / tall, ((grip[1] - floor) * 1000) / tall];
  const closing = s2(lin(grab - 0.12, grab + 0.06, t));
  if (step > 0) robotS(ctx, rx, floor, tall, { who: SHELL.day, lamp, nod: 0.14, ph: (rx + 600) / (ROBOT_STRIDE * tall), amp: 0.6 * Math.max(Math.sin(Math.PI * step), Math.min(1, 6 * away)), near: { to: mix2([110, -520], over, reach), bend: -1, pose: blend('reach', 'closed', closing), angle: mix(1.1, Math.PI / 2, reach) } });
  // the battered one never sits still
  puffs(ctx, gx, SEATS.y - 6, 150, t - landed, { colour: '#ffe3bf', a: 0.6, seed: 31, up: 0.4, wide: 1.5 });
  puffs(ctx, wx, SEATS.y - 6, 150, t - landed, { colour: '#ffe3bf', a: 0.6, seed: 32, up: 0.4, wide: 1.5 });
  lies(ctx, [[wx - 190, SEATS.y + 4], [wx + 210, SEATS.y + 4], [wx + 250, SEATS.y + 24], [wx - 150, SEATS.y + 24]], 0.42);
  const ajar = Math.max(0.12 + 0.05 * Math.sin(t * 9), ...bursts.map((at) => (t > at ? 0.62 : 0)));
  if (t > landed) lunchbox(ctx, wx, SEATS.y, SEATS.w, { light: BOX.slate, lamp, dents: 1, open: ajar, squash: 0.7 * thud, angle: 0.006 * rattle, lift: 2 + Math.abs(rattle) + 22 * burst, shadow: 0, inside: (c) => SURPRISES.forEach((draw, i) => draw(c, t > bursts[i] ? coilOut(t, bursts[i], { freq: 1.9, damp: 4.6 }) : 0, t, [-120, -200])) });
  bursts.forEach((at, i) => puffs(ctx, wx + [-60, 20, 150][i], SEATS.y - 260, 90, t - at, { colour: '#ffe3bf', a: 0.6, seed: 80 + i }));
  const cut = { ground: '#4b2c5e', dark: '#24143c', lit: '#ffd0a0', toLamp: -1 };
  embossed(ctx, 'PAYS WELL', gx, SEATS.y + 146, 92, { ...cut, a: s2(lin(s.w('well') - 0.1, s.w('well') + 0.15, t)) });
  embossed(ctx, 'PAYS LITTLE', wx, SEATS.y + 146, 92, { ...cut, a: s2(lin(s.w('little') - 0.1, s.w('little') + 0.15, t)) });
}
const mix2 = (a, b, share) => [mix(a[0], b[0], share), mix(a[1], b[1], share)];

// ── 8.11: the same lever all day, and a corridor full of surprises ──
const GAP = 14;
const divider = (t, s) => mix(958, 756, s2(lin(s.w('before') - 0.1, s.w('cleaner') + 0.35, t)));
const factory = () => art('station 8 one machine', 1300, H + 100, (c) => {
  backWall(c,'station 8 machine wall', (x, y) => 0.12 + 0.8 * around(960, 260, 820, 0.8, 1.4)(x, y), PLUM);
  c.translate(100, 50);
  form(c, plank(-100, 846, 1300, 300), '#3a2050', sh(900, 846, 100, 1000, '#a8604e', 0.6));
  sunPatch(c, [[620, 60], [800, 60], [560, 700], [330, 700]], 0.32);
  // rows of finished pieces, all alike
  for (let row = 0; row < 3; row++) {
    form(c, plank(640, 196 + row * 134, 560, 12), '#2d1c46');
    for (let i = 0; i < 8; i++) part(c, plank(656 + i * 66, 196 + row * 134 - 56, 48, 56, 5), TIN, [900, -100], { edge: 0.05 });
  }
}, 1);
const PRESS = { x: 214, foot: 862 };
function theLever(ctx, t, s) {
  ctx.drawImage(factory(), -100, -50);
  const lamp = [900, -120];
  const beat = 1.12;
  const u = (((t - s.a) / beat) % 1 + 1) % 1;
  const pull = kf(u, [[0, 0], [0.3, 1, s2], [0.45, 1], [0.8, 0, s2], [1, 0]]);
  const { x, foot } = PRESS;
  lies(ctx, [[60, 866], [880, 866], [700, 960], [-60, 960]], 0.4);
  part(ctx, plank(x - 190, foot - 250, 350, 250, 10), SOOT, lamp, { edge: 0.03 });
  part(ctx, plank(x - 170, foot - 740, 96, 500, 12), SOOT, lamp, { edge: 0.05 });
  part(ctx, plank(x - 170, foot - 790, 330, 120, 18), matter('#6b4a86', '#e0b0b8', '#2f1f55', '#ffe0c8'), lamp, { edge: 0.04 });
  part(ctx, plank(x - 12, foot - 690, 74, 190 + 112 * pull, 6), TIN, lamp, { edge: 0.08 });
  part(ctx, plank(x - 46, foot - 540 + 112 * pull, 142, 54, 8), TIN, lamp, { edge: 0.06 });
  part(ctx, plank(x - 2, foot - 306 + 22 * pull * (u < 0.45 ? 1 : 0), 54, 56 - 22 * pull * (u < 0.45 ? 1 : 0), 4), TIN, lamp, { edge: 0.06 });
  puffs(ctx, x + 26, foot - 270, 60, (u - 0.28) * beat, { colour: '#ffe3bf', a: 0.5, long: 0.6, seed: 12, up: 0.4 });
  const pivot = [x + 176, foot - 262];
  const way = mix(-1.36, -0.72, pull);
  const grip = [pivot[0] + 262 * Math.cos(way), pivot[1] + 262 * Math.sin(way)];
  const who = other(2);
  const [px, h] = [664, 800];
  // the robot, already beside them, learns the same grip
  const near = s2(lin(s.w('robot') - 0.75, s.w('robot') + 0.35, t));
  const rx = mix(1240, 868, near);
  const learns = s2(lin(s.w('robot') + 0.1, s.w('robot') + 0.7, t));
  robotS(ctx, rx, 872, 850, { flip: true, who: SHELL.day, lamp, nod: 0.04, ph: (1240 - rx) / (ROBOT_STRIDE * 850), amp: Math.sin(Math.PI * near), near: { to: mix2([60, -430], [230 - 90 * pull, -640 + 90 * pull], learns), bend: -1, pose: learns > 0.4 ? 'closed' : 'reach' } });
  part(ctx, capsule(pivot, grip, 13, 11), TIN, lamp, { edge: 0.12 });
  part(ctx, oval(grip, 27), matter('#e08a3e', '#ffd48a', '#8a4a3a', '#fff0c0'), lamp, { edge: 0.12 });
  part(ctx, oval(pivot, 34), SOOT, lamp, { edge: 0.12 });
  personS(ctx, px, 870, h, { ...who, t, flip: true, arms: 'none', bow: 0.02 + 0.05 * pull, nod: -0.12, l: 0.9, r: 0.2, shade: 0.7 });
  armTo(ctx, [px, 870, h], who, [grip[0] + 26, grip[1] - 14], { from: [-10, -748], flipped: true, bend: 1, flip: true, pose: 'closed', lamp, thick: 1.05 });
}
// the corridor from above
const ROOM = { w: 420, h: 420, wall: 22 };
const LANE = [424, 640];
const FLOORS = ['#c98a6a', '#a8647a', '#b98a72', '#8e5f86', '#d09a72', '#7d5a8e'];
const LAMP_T = [-500, -900];
/** One mess after another, each in the middle of its room, 0, 0 = middle, ±190 to each side */
const MESSES = [
  (c) => { // a bath that has run over
    part(c, plank(-120, -76, 240, 132, 60), LINEN8, LAMP_T, { edge: 0.05 });
    for (const [x, y, r] of [[-86, -30, 58], [-20, -56, 66], [56, -34, 62], [104, 22, 54], [30, 34, 74], [-54, 52, 62], [-10, 108, 50], [76, 96, 44], [-108, 104, 36], [128, 128, 26]]) part(c, oval([x, y], r, r * 0.92), matter('#e9dcec', '#ffffff', '#a48cc0', '#ffffff'), LAMP_T, { edge: 0.05 });
    part(c, even([[-14, -2], [16, -10], [30, 4], [48, 0, 1], [32, 18], [6, 22], [-18, 14]], 50), STRAW, LAMP_T, { edge: 0.08 });
  },
  (c) => { // a pillow fight
    part(c, plank(-120, -150, 240, 260, 16), TIMBER_DARK, LAMP_T, { edge: 0.04 });
    part(c, even([[-108, -60], [-20, -84], [70, -50], [110, -66], [106, 90], [40, 70], [-30, 104], [-112, 84]], 100), matter('#7f93d8', '#e6ecff', '#3b3f94', '#ffffff'), LAMP_T, { edge: 0.05 });
    for (const [x, y, a] of [[-60, -110, 0.3], [90, 128, -0.5]]) part(c, put(plank(-52, -32, 104, 64, 22), [x, y], a), LINEN8, LAMP_T, { edge: 0.06 });
    const random = prng(12);
    for (let i = 0; i < 34; i++) part(c, put(even([[-15, 0, 1], [-4, -5], [10, -4], [15, 0, 1], [8, 4], [-4, 4]], 30), [340 * random() - 170, 330 * random() - 160], 6 * random(), 0.8 + 0.7 * random()), LINEN8, LAMP_T);
  },
  (c) => { // somebody has pitched a tent
    lies(c, [[-110, 130], [150, 140], [180, -60], [120, -110]], 0.4);
    part(c, [[-130, -110], [0, -124], [0, 128], [-130, 112]], LEAF, LAMP_T, { edge: 0.03 });
    part(c, [[0, -124], [130, -110], [130, 112], [0, 128]], { ...LEAF, ground: '#44706a', lit: '#8aa67a' }, LAMP_T, { edge: 0.03 });
    part(c, oval([-30, 166], 20), STRAW, LAMP_T);
    halo(c, -30, 166, 90, P.g2, 0.8);
  },
  (c) => { // the party is over
    part(c, oval([0, -10], 108), TIMBER, LAMP_T, { edge: 0.04 });
    part(c, oval([-14, -20], 50), LINEN8, LAMP_T, { edge: 0.06 });
    part(c, [[-14, -20], [36, -34], [36, -4]], TIMBER_DARK, LAMP_T);
    for (const [x, y, colour] of [[-140, -130, 0], [140, -140, 1], [156, 60, 2], [-150, 90, 3], [40, 150, 4], [-50, 156, 2]]) part(c, oval([x, y], 40, 45, x), [BOX.lilac, BOX.apricot, BOX.petrol, BOX.plum, BOX.indigo][colour], LAMP_T, { edge: 0.08 });
    for (const [x, y] of [[52, 20], [30, -76], [-70, 34]]) part(c, oval([x, y], 15), TIN, LAMP_T, { edge: 0.2 });
    part(c, limb(spline([[-180, -20], [-90, -80], [10, -60], [100, -110], [180, -60]], 30), [5, 5, 5], 60), BOX.apricot, LAMP_T);
  },
  (c) => { // a band lives here
    for (const [x, y, r, light] of [[-40, -40, 74, LINEN8], [62, 28, 48, LINEN8], [-104, 70, 44, LINEN8], [70, -96, 52, STRAW], [-138, -110, 46, STRAW]]) {
      part(c, oval([x, y], r + 7), SOOT, LAMP_T, { edge: 0.08 });
      part(c, oval([x, y], r), light, LAMP_T, { edge: 0.03 });
    }
    part(c, even([[60, 96], [100, 84], [120, 110], [150, 116], [160, 158], [118, 178], [90, 152], [58, 142]], 80), matter('#b8694c', '#ffd49a', '#51284e', '#fff0c8'), LAMP_T, { edge: 0.06 });
    part(c, plank(-110, 122, 180, 14, 4), TIMBER_DARK, LAMP_T);
  },
];
function roomAt(ctx, i, x, y, upper) {
  form(ctx, plank(x, y, ROOM.w, ROOM.h), FLOORS[i % 6], sh(x + ROOM.w, y + ROOM.h, x + 60, y + 60, '#4b2c5e', 0.45));
  for (let k = 1; k < 6; k++) form(ctx, plank(x, y + k * 70, ROOM.w, 2.4), rgba('#4b2c5e', 0.25));
  scaled(ctx, x + ROOM.w / 2, y + ROOM.h / 2 + (upper ? 16 : -10), 1, MESSES[i % MESSES.length]);
  part(ctx, plank(x - ROOM.wall / 2, y - 20, ROOM.wall, ROOM.h + 40), TIMBER_DARK, [x - 700, y - 700], { edge: 0.1 });
}
const NEXT = 4; // the closed room in the upper row
/** The corridor as one long picture with everything that does not move */
const hotel = () => art('station 8 hotel', 3200, H, (c) => {
  form(c, plank(0, 0, 3200, H), '#4b2c5e');
  form(c, plank(0, LANE[0], 3200, LANE[1] - LANE[0]), '#7a3f66', sh(0, LANE[0], 0, LANE[1], '#b8695a', 0.5));
  for (let i = 0; i < 24; i++) form(c, put([[-26, 0], [0, -26], [26, 0], [0, 26]], [i * 140 + 60, 532]), rgba('#ffd0a0', 0.25));
  for (const y of [LANE[0] + 14, LANE[1] - 20]) form(c, plank(0, y, 3200, 5), rgba('#ffd0a0', 0.4));
  for (let i = 0; i < 8; i++) {
    roomAt(c, i, i * ROOM.w, LANE[0] - ROOM.h - ROOM.wall, true);
    roomAt(c, i + 2, i * ROOM.w - 150, LANE[1] + ROOM.wall, false);
  }
  const wallOf = (y, shift) => {
    for (let i = -1; i < 8; i++) part(c, plank(i * ROOM.w + shift + 150, y, ROOM.w - 130, ROOM.wall, 2), TIMBER_DARK, [900, -700], { edge: 0.12 });
  };
  wallOf(LANE[0] - ROOM.wall, 0);
  wallOf(LANE[1], -150);
}, 1);
const doorOf = (i) => [i * ROOM.w + 85, LANE[0] - ROOM.wall];
/** The cleaner from straight above, looking to the right, with the cart in front */
function cleaner(ctx, x, y, h, { lamp, ph, amp, angle = 0 }) {
  const { sleeve, skin } = armsOf(other(4));
  const fair = matter('#c49a62', '#ffe2b0', '#6d3f52', '#fff0c8');
  scaled(ctx, x, y, h / 1000, (c) => {
    const at = lampFor(lamp, x, y, h / 1000, angle);
    for (const side of [-1, 1]) part(c, oval([Math.sin(2 * Math.PI * ph) * 120 * amp * side, side * 60], 74, 34), SOOT, at, { edge: 0.1 });
    for (const side of [-1, 1]) {
      part(c, limb([[6, side * 158], [130, side * 190], [262, side * 122]], [58, 50, 38], 60), sleeve, at, { edge: 0.08 });
      part(c, oval([286, side * 116], 40, 34), skin, at, { edge: 0.1 });
    }
    part(c, even([[-84, -150], [-20, -196], [60, -182], [88, -90], [92, 0], [88, 90], [60, 182], [-20, 196], [-84, 150], [-106, 0]], 100), sleeve, at, { edge: 0.05 });
    form(c, oval([18, 6], 112, 104), rgba('#1a1240', 0.4));
    part(c, oval([10, 0], 96, 88), fair, at, { edge: 0.06 });
    part(c, oval([-74, 0], 46, 44), fair, at, { edge: 0.08 });
  }, angle);
}
/** Towels, bottles, a bucket and the mop. x, y = the middle of the cart */
function cart(ctx, x, y, lamp, sway) {
  lies(ctx, plank(x - 92, y - 56, 220, 138, 12), 0.45);
  for (const [dx, dy] of [[-84, -62], [84, -62], [-84, 62], [84, 62]]) part(ctx, oval([x + dx, y + dy], 14, 9), SOOT, lamp);
  part(ctx, plank(x - 104, y - 60, 208, 120, 12), TIN, lamp, { edge: 0.05 });
  form(ctx, plank(x - 94, y - 50, 188, 100, 8), '#5a4a7e');
  for (const [dx, dy, light] of [[-60, -24, LINEN8], [-60, 24, BOX.apricot]]) for (let i = 0; i < 2; i++) part(ctx, plank(x + dx - 30 + 3 * i, y + dy - 20 - 3 * i, 58, 38, 6), light, lamp, { edge: 0.06 });
  for (const [dx, dy, light] of [[0, -30, LEAF], [28, -32, BOX.petrol], [54, -26, STRAW]]) { part(ctx, oval([x + dx, y + dy], 14), light, lamp, { edge: 0.12 }); form(ctx, oval([x + dx, y + dy], 5), '#fff6e0'); }
  part(ctx, oval([x + 44, y + 22], 30), BOX.slate, lamp, { edge: 0.12 });
  form(ctx, oval([x + 44, y + 22], 22), '#aab6ea');
  part(ctx, capsule([x - 70, y + 6 + sway], [x + 150, y - 2 - sway], 5), TIMBER, lamp, { edge: 0.2 });
  for (let i = -3; i < 4; i++) part(ctx, capsule([x + 150, y - 2 - sway], [x + 186, y - 2 - sway + i * 11], 5), LINEN8, lamp);
}
const walkOf = (t, s) => kf(t, [[s.a - 1, 360], [s.w('robot'), 620, s2], [s.w('cleaner') - 0.1, 700, s2], [s.w('next room') + 0.25, doorOf(NEXT)[0] - 316, s2]]);
function theCorridor(ctx, t, s, room) {
  const x = walkOf(t, s);
  const speed = (walkOf(t + 0.05, s) - walkOf(t - 0.05, s)) / 0.1;
  const look = kf(t, [[s.a - 1, 0], [s.w('before'), 60, s2], [s.w('next room') + 0.35, doorOf(NEXT)[0] - 760, s2]]);
  ctx.save();
  ctx.translate(room.x - look, 0);
  ctx.drawImage(hotel(), 0, 0);
  const lamp = [look + 300, -500];
  // the room nobody has seen today
  const left = NEXT * ROOM.w;
  const asks = lin(s.w('next room') - 0.12, s.w('next room') + 0.2, t);
  form(ctx, plank(left + ROOM.wall / 2, -40, ROOM.w - ROOM.wall, LANE[0] + 18), '#1d1540', orb(left + 210, 230, 260, '#432a5e', 0.8));
  if (asks > 0) type(ctx, '?', left + 210, 330 + 26 * (1 - bk(asks, 1.6)), { size: 330, color: '#ffe0a0', align: 'center', a: s2(asks) });
  for (let i = 0; i < 8; i++) { // doors: all of them stand open but one
    const [dx, dy] = doorOf(i);
    const shut = i === NEXT;
    const ajar = shut ? 0.1 + 0.12 * s2(lin(s.w('holds') - 0.1, s.w('holds') + 0.4, t)) : 1.5;
    part(ctx, put(plank(0, -7, 128, 14, 3), [dx - 62, dy + 11], -ajar), shut ? BOX.apricot : TIMBER, lamp, { edge: 0.12 });
  }
  cart(ctx, x + 226, 540, lamp, 2 * osc(t, 1, 0, 6));
  lies(ctx, oval([x + 24, 556], 80, 74), 0.4);
  cleaner(ctx, x, 536, 372, { lamp, ph: x / 200, amp: clamp(Math.abs(speed) / 160) });
  ctx.restore();
}
/** Two places side by side: draws(ctx, t, s, { x, y, w, h }) of each */
const PLACES = (t, s) => {
  const split = divider(t, s);
  return [{ x: 0, y: 0, w: split - GAP, h: H, shift: (split - GAP) / 2 - 576 }, { x: split + GAP, y: 0, w: W - split - GAP, h: H, shift: 0 }];
};
function place(ctx, i, t, s) {
  const { x, y, w, h, shift } = PLACES(t, s)[i];
  inside(ctx, (c) => c.rect(x, y, w, h), (c) => {
    if (i === 0) {
      c.translate(shift, 0);
      theLever(c, t, s);
    } else theCorridor(c, t, s, { x });
  });
}
function twoPlaces(ctx, t, s) {
  form(ctx, plank(0, 0, W, H), '#1d1540');
  for (const i of [0, 1]) place(ctx, i, t, s);
  const split = divider(t, s);
  part(ctx, plank(split - GAP, -30, 2 * GAP, H + 60), TIMBER, [split - 900, -200], { edge: 0.1 });
}

// ── the ways between them ──
/** The five empty boxes sink down into the front boards of five nests, which have stood behind them all the time */
export const boxesToNests = through8(() => [960, 772, 834], () => [HUB[0], HUB[1] + (NEST.y - 36) * GROWN, (2 * NEST.pitch + NEST.w / 2) * GROWN], {
  m: [960, 640, 834], lead: DAYS_LEAVE, dur: 1.15, beyond: true, edge: (r) => plank(-r, -r * 0.13, 2 * r, r * 0.26, 8),
  draw: (c, [x, y, r], v, t, s) => {
    const there = 1 - lin(0.66, 0.76, v);
    if (there <= 0) return;
    const w = (300 / 834) * r;
    const lamp = [x - (440 / 834) * r, y - (872 / 834) * r];
    for (let i = 0; i < 5; i++) {
      const sunk = s2(lin(0.26 + 0.025 * i, 0.54 + 0.025 * i, v));
      const [px, foot] = [x + (i - 2) * 1.14 * w, y + mix(104 / 834, 36 / 327, sunk) * r];
      c.save();
      c.globalAlpha *= there;
      if (sunk > 0) nest(c, px, foot, w, lamp);
      c.globalAlpha *= 1 - lin(0.86, 1, sunk);
      c.translate(px, foot);
      c.scale(1, mix(1, 0.3, sunk)); // the front of a box is then as high as the board of a nest
      dayBox(c, i, 0, 0, w, t, s, [lamp[0] - px, lamp[1] - foot]);
      c.restore();
    }
  },
});
/** Two nests drop out of the house and land on the bench as the two boxes */
const nestsToBoxes = {
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after) {
    const share = kf(u, [[0, 0], [0.72, 1, (x) => x ** 1.7], [1, 1]]);
    const seam = H * (1 - share);
    for (const [draw, from, to, y] of [[before, 0, seam, -H * share], [after, seam, H, seam]]) {
      if (to - from < 1) continue;
      inside(ctx, (c) => c.rect(0, from, W, to - from), (c) => { c.translate(0, y); draw(c); });
    }
    // the edge of the field: turf with roots that hang into the air
    const edge = seam + 150 * (1 - lin(0, 0.12, share)) - 170 * lin(0.8, 1, share);
    if (share > 0 && share < 1) {
      const turf = Array.from({ length: 34 }, (_, i) => [-60 + i * 62, edge + 30 + 26 * Math.sin(i * 1.7) + 22 * Math.sin(i * 0.61 + 1)]);
      for (const [i, [x, y]] of turf.entries()) form(ctx, limb(spline([[x, y - 20], [x + 10 * Math.sin(i), y + 26], [x + 26 * Math.sin(i * 2.3), y + 44 + 34 * Math.abs(Math.sin(i * 1.3))]], 14), [6, 3, 1], 24), '#2d1c46');
      form(ctx, [[-120, edge - 30], ...spline(turf, 120), [W + 120, edge - 30]], '#2d1c46', sh(0, edge - 30, 0, edge + 60, '#6d4052', 0.6));
    }
    if (u > 0.739) return; // they have landed, from here on the shot draws them
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.05, u);
    [[1, SEATS.worn, { light: BOX.slate, dents: 1, open: 0.12 }], [3, SEATS.gold, { light: BULLION }]].forEach(([i, seat, look], k) => {
      const go = s2(lin(0.03, 0.72, u));
      const from = [HUB[0] - (i - 2) * NEST.pitch * GROWN, HUB[1] - (NEST.y - 37) * GROWN - H * share];
      const w = mix(NEST.w * GROWN, SEATS.w, s2(lin(0.1, 0.7, u)));
      const flip = Math.PI * s2(lin(0.08 + 0.05 * k, 0.6 + 0.05 * k, u)); // half a somersault: its open side goes away from us, its back is a lunch box
      ctx.save();
      ctx.translate(mix(from[0], seat, go), mix(from[1], SEATS.y - 124 + H * (1 - share), go));
      ctx.rotate((k ? 0.22 : -0.22) * Math.sin(flip));
      const front = flip < Math.PI / 2;
      const thick = 0.5 * w * Math.sin(flip);
      const lamp = [mix(-700, 430 - seat, go), mix(-700, 60 - SEATS.y, go)];
      part(ctx, plank(-0.49 * w, -thick / 2, 0.98 * w, thick, 0.03 * w), front ? TIMBER_DARK : look.light, lamp, { edge: 0.05 });
      ctx.scale(1, Math.max(0.02, Math.abs(Math.cos(flip))));
      if (front) {
        ctx.rotate(Math.PI); // the house stands on its head
        nest(ctx, 0, 0.31 * w, w, [-lamp[0], -lamp[1]], 0);
      } else lunchbox(ctx, 0, 0.31 * w, w, { ...look, lamp, shadow: 0 });
      ctx.restore();
    });
    ctx.restore();
  },
};
/** Both boxes open into the two workplaces. The empty spot of the golden one is a room as well */
const boxesToPlaces = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, before, after, t) {
    before(ctx);
    const ends = PLACES(t, next.s);
    [SEATS.gold, SEATS.worn].forEach((x, i) => {
      const open = s2(lin(0.06 * i, 0.94 + 0.06 * i, u));
      if (open <= 0) return;
      const wide = clamp(open * 3);
      const from = { x: x - 0.44 * SEATS.w * wide, y: SEATS.y - 90 - 150 * wide, w: 0.88 * SEATS.w * wide, h: 60 + 150 * wide };
      const to = ends[i];
      const go = s2(lin(0.16, 1, open));
      const now = Object.fromEntries(['x', 'y', 'w', 'h'].map((key) => [key, mix(from[key], to[key], go)]));
      const k = Math.max(now.w / to.w, now.h / to.h);
      const bar = GAP * (1 - lin(0.9, 1, open));
      if (bar > 0.3) part(ctx, plank(now.x - bar, now.y - bar, now.w + 2 * bar, now.h + 2 * bar, 4), i ? BOX.slate : BULLION, [430, 60], { edge: 0.03 });
      inside(ctx, (c) => c.rect(now.x, now.y, now.w, now.h), (c) => {
        c.translate(now.x + now.w / 2, now.y + now.h / 2);
        c.scale(k, k);
        c.translate(-to.x - to.w / 2, -to.y - to.h / 2);
        after(c);
      });
    });
    if (u > 0.97) { // the wall between them stands
      ctx.save();
      ctx.globalAlpha *= lin(0.97, 1, u);
      after(ctx);
      ctx.restore();
    }
  },
});

export default (T, onwards) => [
  { id: '8.09', draw: henhouse, out: settled(nestsToBoxes) },
  { id: '8.10', draw: twoBoxes, out: (next) => settled(boxesToPlaces(next)) },
  { id: '8.11', draw: twoPlaces, out: (next) => settled(onwards(next)) },
];
