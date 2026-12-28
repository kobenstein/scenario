// 8.01 to 8.03: two cooks with the same name on their lunch boxes, the grill where every burger is the same, and the crate that is another one every morning.
import { art, bk, clamp, even, form, H, halo, kf, lin, limb, mix, mixHex, orb, osc, P, personF, rgba, ring, s2, scaled, sh, soft, spline, type, W } from '../../../../bausatz/index.mjs';
import { BOX, capsule, coil, coilOut, handT, lunchbox, matter, oval, part, plank, put } from './signs.mjs';
import { armsOf, armTo, around, shade, wall } from './s6.mjs';
import { APRICOT, backWall, boxed, chefHat, COOKS, creep, creptTo, hatOn, inside, LEAF, lies, LINEN8, PLUM, SOOT, sunPatch, through8, TIMBER, TIMBER_DARK, TIN, veil } from './s8.mjs';

// ── what the market had ──
const PURPLE = matter('#7f8f62', '#f0e6a0', '#4a3560', '#fff8d0');
/** An artichoke from the front, w = its width in px */
export function artichoke(ctx, x, y, w, { angle = 0, lamp = [x - 500, y - 700] } = {}) {
  const size = w / 100;
  const near = [(lamp[0] - x) / size, (lamp[1] - y) / size];
  scaled(ctx, x, y, size, (c) => {
    part(c, plank(-9, 36, 18, 26, 4), LEAF, near, { edge: 0.1 });
    part(c, oval([0, 4], 46, 44), { ...PURPLE, ground: PURPLE.dark }, near, { edge: 0.06 });
    // the leaves lie over each other like tiles, the lowest on top, and every tip is a little plum
    [[-22, 3, 20], [-6, 4, 32], [12, 3, 28], [28, 4, 36], [40, 3, 22]].forEach(([foot, count, reach]) => {
      for (const i of [0, 3, 1, 2]) {
        if (i >= count) continue;
        const share = (i / (count - 1)) * 2 - 1;
        const leaf = put(even([[0, -34, 1], [15, -14], [17, 4], [0, 14], [-17, 4], [-15, -14]], 40, 0.55), [share * reach, foot + 2 - 5 * Math.abs(share)], share * 0.62);
        part(c, leaf, PURPLE, near, { edge: 0.08, dark: 0.55 });
        form(c, leaf, null, orb(...put([[0, -32]], [share * reach, foot + 2 - 5 * Math.abs(share)], share * 0.62)[0], 17, '#7a4a78', 0.8));
      }
    });
  }, angle);
}
const CAP = matter('#d9b48a', '#fff2d6', '#7d5468', '#ffffff');
/** Three mushrooms that lean on each other, w = their width in px */
export function mushrooms(ctx, x, y, w, { angle = 0, lamp = [x - 500, y - 700] } = {}) {
  const size = w / 100;
  const near = [(lamp[0] - x) / size, (lamp[1] - y) / size];
  scaled(ctx, x, y, size, (c) => {
    for (const [px, py, k, lean] of [[-26, 4, 0.82, -0.4], [28, 2, 0.86, 0.35], [0, 14, 1.05, 0.02]]) {
      scaled(c, px, py, k, (q) => {
        part(q, even([[-9, -10, 1], [-10, 20], [-13, 36], [13, 36], [10, 20], [9, -10, 1]], 40), LINEN8, near, { edge: 0.06 });
        part(q, even([[-34, -6], [-30, -26], [0, -42], [30, -26], [34, -6], [20, 0], [-20, 0]], 60, 0.5), CAP, near, { edge: 0.07 });
      }, lean);
    }
  }, angle);
}
const SCALES = matter('#b9b4d2', '#fff4e2', '#5a5390', '#ffffff');
const FISH = even([[-50, 0], [-40, -9], [-18, -15], [8, -13.5], [30, -6], [39, -3, 1], [52, -13, 1], [49, 0], [52, 13, 1], [39, 3, 1], [30, 7], [8, 14], [-18, 14.5], [-40, 8]], 150, 0.5);
/** A whole fish from the side, its head on the left. w = its length in px */
export function fish(ctx, x, y, w, { angle = 0, lamp = [x - 500, y - 700], flap = 0 } = {}) {
  const size = w / 104;
  const near = [(lamp[0] - x) / size, (lamp[1] - y) / size];
  const bent = (points) => points.map(([px, py]) => [px, py + flap * 0.004 * px * px]);
  scaled(ctx, x, y, size, (c) => {
    part(c, bent(even([[-14, -13, 1], [-4, -22], [14, -20], [20, -10, 1]], 40)), { ...SCALES, ground: SCALES.dark }, near);
    part(c, bent(even([[2, 13, 1], [10, 20], [20, 16], [18, 9, 1]], 30)), { ...SCALES, ground: SCALES.dark }, near);
    part(c, bent(FISH), SCALES, near, { edge: 0.05, wrap: 0.5 });
    form(c, bent(FISH), null, (q) => {
      form(q, bent(even([[-60, -26], [60, -26], [60, -5], [20, -4], [-20, -6], [-50, -2]], 60)), rgba('#4a4488', 0.55));
      for (let i = 0; i < 26; i++) form(q, bent(limb([[-18 + (i % 9) * 6, -3 + 5 * Math.floor(i / 9)], [-16 + (i % 9) * 6, -0.5 + 5 * Math.floor(i / 9)]], [0.5, 0.5], 8)), rgba('#5a5390', 0.5));
    });
    form(c, bent(limb(spline([[-29, -11], [-25, 0], [-29, 10]], 10), [0.5, 1, 0.5], 20)), rgba('#4a4488', 0.8));
    form(c, bent(oval([-38.5, -3], 2.9)), '#fff4d8');
    form(c, bent(oval([-38.8, -3], 1.6)), '#1a1240');
  }, angle);
}

// ── 8.01: the same hat, the same name, two very different boxes ──
const PASS = 790;
const HEAT = [960, 210];
const LEFT = 640;
const RIGHT = 1280;
const BOXW = 340;
const TALL = 1010;
const FLOOR = 1218;
const tiled = () => art('station 8 kitchen wall', W + 200, PASS + 200, (c) => {
  backWall(c,'station 8 pass', (x, y) => 0.1 + 0.78 * around(HEAT[0], HEAT[1] + 170, 720, 0.8, 1.5)(x, y), PLUM);
  c.translate(100, 100);
  c.globalAlpha *= 0.3;
  for (let y = 0; y < PASS + 60; y += 84) form(c, plank(-100, y, W + 200, 3), '#1d1540');
  for (let y = 0, row = 0; y < PASS + 60; y += 84, row++) for (let x = -100 + (row % 2) * 84; x < W + 100; x += 168) form(c, plank(x, y, 3, 84), '#1d1540');
}, 1);
/** Pans and ladles on the rail behind them, only shapes against the wall */
const rail = () => art('station 8 rail of pans', W, 420, (c) => {
  const lamp = [HEAT[0], HEAT[1] + 200];
  part(c, plank(-20, 60, W + 40, 13, 6), SOOT, lamp, { edge: 0.2 });
  for (const [x, r, long] of [[120, 74, 80], [312, 52, 60], [1610, 58, 66], [1796, 80, 84]]) {
    part(c, capsule([x, 60], [x, 60 + long + 20], 7), SOOT, lamp);
    part(c, oval([x, 76 + long + r], r, r, 0, 70), SOOT, lamp, { edge: 0.06, wrap: 0.3 });
    part(c, oval([x, 76 + long + r], r * 0.8, r * 0.8, 0, 70), { ...SOOT, ground: SOOT.dark }, lamp, { edge: 0.03, wrap: 0.2 });
  }
  for (const x of [462, 1470]) { part(c, capsule([x, 60], [x, 214], 5), SOOT, lamp); part(c, oval([x, 226], 25, 18), SOOT, lamp); }
}, 1);
/** The copper lamp that keeps the plates warm */
function heatLamp(ctx, t) {
  const swing = 0.012 * osc(t, 1, 3);
  scaled(ctx, HEAT[0], -40, 1, (c) => {
    part(c, capsule([0, 0], [0, 120], 5), SOOT, [300, 400]);
    part(c, even([[-26, 112, 1], [26, 112, 1], [48, 160], [112, 226], [122, 246, 1], [-122, 246, 1], [-112, 226], [-48, 160]], 100, 0.5), matter('#c8764a', '#ffd9a0', '#5a2f52', '#fff6d8'), [500, -160], { edge: 0.05 });
    form(c, oval([0, 246], 120, 15), '#fff3cc');
  }, swing);
  halo(ctx, HEAT[0], HEAT[1] + 20, 520, P.g2, 0.6 + 0.04 * osc(t, 1, 8, 3), { grain: 0.3 });
}
const goods = [ // what flies out of the right box: [kind, seconds after it opens, to the side, how high, turns]
  ['artichoke', 0, -232, 330, -0.5], ['mushrooms', 0.06, 214, 60, 0.7], ['fish', 0.12, 286, 356, 0.42],
];
function flyOut(ctx, since, x, y) {
  for (const [kind, late, side, high, turn] of goods) {
    const age = since - late;
    if (age <= 0) continue;
    const u = 1 - Math.exp(-5.4 * age); // it shoots up and then hangs for a moment, because the sentence is over before it falls
    const spot = [x + side * u, y - high * u + 22 * age * age];
    const size = 0.45 + 0.55 * u;
    const options = { angle: turn * u + 0.16 * age, lamp: HEAT };
    if (kind === 'artichoke') artichoke(ctx, ...spot, 136 * size, options);
    if (kind === 'mushrooms') mushrooms(ctx, ...spot, 146 * size, options);
    if (kind === 'fish') fish(ctx, ...spot, 330 * size, options);
  }
}
function cook(ctx, who, x, up, hat, options) {
  const y = FLOOR + 560 * (1 - up);
  personF(ctx, x, y, TALL, { ...who, ...options });
  const [hx, , wide] = hatOn(x, y, TALL);
  chefHat(ctx, hx + (options.turn ?? 0) * 16, hat.y, wide, { lamp: HEAT, angle: hat.angle ?? 0, squash: hat.squash ?? 0, flip: hat.flip });
}
function sameName(ctx, t, s) {
  ctx.drawImage(tiled(), -100, -100);
  ctx.drawImage(rail(), 0, 0);
  const [come, differs, answers] = [s.w('Two') - 0.5, s.w('very'), s.w('very different') + 0.42];
  const [home] = [hatOn(0, FLOOR, TALL)[1]];
  heatLamp(ctx, t);
  [[LEFT, COOKS.same, 0], [RIGHT, COOKS.market, 0.16]].forEach(([x, who, late], i) => {
    const up = kf(t, [[come + late, 0], [come + late + 0.62, 1.035, s2], [come + late + 0.9, 1, s2]]);
    // the hats hang there from the start, the heads come up into them
    const pushed = Math.max(0, up - 1) * 560;
    const landed = t - come - late - 0.5;
    const since = t - answers;
    const scared = i ? bk(clamp(since * 4)) : 0;
    const hop = i && since > 0 ? 58 * Math.max(0, Math.sin(Math.PI * clamp(since / 0.55))) : 0;
    cook(ctx, who, x + 44 * scared, up, {
      y: home - pushed - hop, angle: (up < 0.9 ? 0.05 * Math.sin(t * 2.1 + i) : 0) + 0.09 * scared, squash: 0.5 * ring(landed, 2.4, 6), flip: Boolean(i),
    }, {
      t, arms: i && since > 0 ? 'none' : i ? 'down' : 'pocket', turn: i ? mix(0, -0.35, scared) : 0.35 * s2(lin(answers + 0.1, answers + 0.7, t)) + 0.06 * osc(t, 1, 2), nod: i ? -0.2 + 0.3 * scared : -0.24, lean: 26 * scared, l: i ? 1 : 0.3, r: i ? 0.3 : 1, shade: 0.7,
    });
    if (i && since > 0) for (const side of [-1, 1]) {
      armTo(ctx, [x + 44 * scared, FLOOR, TALL], who, [x + 44 + side * mix(150, 300, scared), PASS - mix(180, 440, scared) + 10 * osc(t, 1, side, 6)], { from: [side * 92, -728], bend: -side, flip: side < 0, pose: 'reach', lamp: HEAT, turn: side * -0.4, thick: 0.92 });
    }
  });
  // the pass
  part(ctx, plank(-60, PASS - 8, W + 120, 44, 5), TIN, [HEAT[0], HEAT[1]], { edge: 0.08, deep: 200 });
  form(ctx, plank(-60, PASS + 36, W + 120, 420), '#51305a', sh(960, PASS + 30, 960, PASS + 260, '#a8644e', 0.75), sh(0, PASS + 36, 0, PASS + 62, '#1d1540', 0.6));
  for (const x of [320, 960, 1600]) form(ctx, plank(x - 3, PASS + 36, 6, 420), '#2d1c46');
  halo(ctx, 960, PASS + 6, 620, P.g1, 0.42, { flat: 0.08, grain: 0.4 });
  // the two boxes: one asleep, one that cannot wait
  lies(ctx, oval([LEFT - 60, PASS + 4], 190, 14));
  lunchbox(ctx, LEFT, PASS, BOXW, { light: BOX.apricot, lamp: HEAT, tag: 'COOK', shadow: 0 });
  const since = t - answers;
  const nervous = clamp((t - s.a) / 0.5) * mix(0.5, 1, lin(come + 1, differs, t)) + 0.9 * lin(differs - 0.1, answers, t);
  const hop = 15 * nervous * Math.abs(Math.sin(t * 15)) * (since > 0 ? 0.35 : 1) + (since > 0 ? 34 * Math.max(0, ring(since + 0.04, 2, 4)) : 0);
  lies(ctx, oval([RIGHT + 60, PASS + 4], 190 - hop, 14), 0.45 - hop * 0.004);
  const out = coilOut(t, answers);
  lunchbox(ctx, RIGHT, PASS, BOXW, {
    light: BOX.apricot, lamp: HEAT, tag: 'COOK', shadow: 0, lift: hop, angle: 0.02 * nervous * Math.sin(t * 29) + 0.05 * ring(since, 3, 4), open: since > 0 ? 0.84 * (1 - Math.exp(-15 * since)) + 0.05 * ring(since, 3, 4) : 0.02 * nervous * Math.abs(Math.sin(t * 15)),
    inside: since > 0 ? (c) => coil(c, [0, 8], [5 * osc(t, 1, 4, 4), 4 - 64 * out], 13, { turns: 6, lamp: [-100, -200] }) : null,
  });
  if (since > 0) flyOut(ctx, since, RIGHT, PASS - 260);
  // right in front of the lens: plates that wait
  ctx.drawImage(soft('station 8 plates in front', 620, 330, (c) => { for (let i = 0; i < 7; i++) part(c, oval([290, 300 - i * 30], 250, 34), TIN, [900, -500], { edge: 0.05 }); }, 14), -260, 850, 620, 330);
}

// ── 8.02: the same burger all night ──
const GRID = { x: 335, y: 330, dx: 250, dy: 212, r: 92 };
const spotAt = (column, row) => [GRID.x + column * GRID.dx, GRID.y + row * GRID.dy];
const BEAT = 0.31;
const RAW = matter('#a8685c', '#e9a98a', '#5c3352', '#ffd9bc');
const SEARED = matter('#5d3340', '#c07a4a', '#2a1634', '#ffc27a');
const pattyPicture = (done) => art(`station 8 patty ${done}`, 260, 260, (c) => {
  const light = done ? SEARED : RAW;
  const edge = Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * 2 * Math.PI; const r = 108 + 3 * Math.sin(5 * a) + 2 * Math.sin(9 * a + 1); return [130 + r * Math.cos(a), 130 + r * Math.sin(a)]; });
  part(c, edge, light, [-300, -300], { edge: 0.05, wrap: 0.4 });
  form(c, edge, null, (q) => {
    if (done) for (let i = -2; i < 3; i++) form(q, put(plank(-120, -7, 240, 14, 7), [130 + i * 22, 130 + i * 40], -0.5), '#23112e');
    for (let i = 0; i < 26; i++) form(q, oval([40 + ((i * 97) % 180), 40 + ((i * 61) % 180)], 3 + (i % 3)), rgba(done ? '#1d1030' : '#7c4558', 0.5));
  });
}, 1);
/** One burger. turn 0 = raw side up, 1 = turned over. In between it is in the air */
function patty(ctx, x, y, r, turn) {
  const air = Math.sin(Math.PI * clamp(turn));
  const flat = Math.max(0.06, Math.abs(Math.cos(Math.PI * clamp(turn))));
  lies(ctx, oval([x + 12 + 46 * air, y + 14 + 60 * air], r * 1.04 * (1 - 0.12 * air), r * 1.04 * mix(1, flat, air)), 0.5 - 0.18 * air, '#0d0a28');
  const size = (r / 108) * (1 + 0.32 * air);
  ctx.save();
  ctx.translate(x - 8 * air, y - 74 * air);
  ctx.rotate(-0.5 * air);
  ctx.scale(size, size * flat);
  if (flat < 0.5) part(ctx, oval([0, 0], 108, 108), SEARED, [-200, -300], { edge: 0.1 });
  ctx.drawImage(pattyPicture(turn > 0.5 ? 1 : 0), -130, -130);
  ctx.restore();
}
const griddle = () => art('station 8 griddle', W + 200, H + 200, (c) => {
  const lamp = [300, -900];
  c.translate(100, 100);
  form(c, plank(-100, -100, W + 200, H + 200), '#6d4052');
  part(c, plank(120, 178, 1680, 1100, 26), TIN, lamp, { edge: 0.01, wrap: 0.2 });
  const steel = matter('#2f2755', '#6a5386', '#17123c', '#a37f94');
  part(c, plank(156, 212, 1608, 1100, 16), steel, [-200, -500], { edge: 0, wrap: 0.9, dark: 0.5 });
  c.globalAlpha *= 0.22;
  for (let i = 0; i < 40; i++) form(c, limb([[170 + ((i * 211) % 1500), 240 + ((i * 131) % 800)], [330 + ((i * 211) % 1500), 226 + ((i * 131) % 800)]], [1, 2.4, 1], 8), '#cbb2d4');
}, 1);
/** The rail with the orders: always the same one */
function orders(ctx, t, s) {
  const slide = ((t - s.a) / (2 * BEAT)) * 1;
  const moved = Math.floor(slide) + s2(clamp((slide % 1) * 3));
  form(ctx, plank(-100, -100, W + 200, 268), '#4b2c5e', sh(400, -100, 900, 190, '#a8644e', 0.7));
  for (let i = -1; i < 9; i++) {
    const x = 60 + (i - (moved % 1)) * 262;
    const flutter = 0.02 * Math.sin(t * 3 + i + Math.floor(moved)) + 0.03 * ring((slide % 1) * 0.6, 3, 5);
    lies(ctx, put(plank(-108, 0, 224, 146), [x + 130, 36], flutter), 0.4);
    scaled(ctx, x + 122, 28, 1, (c) => {
      part(c, [[-112, 0], [112, 0], [112, 136], [96, 144], [80, 136], [64, 144], [48, 136], [32, 144], [16, 136], [0, 144], [-16, 136], [-32, 144], [-48, 136], [-64, 144], [-80, 136], [-96, 144], [-112, 136]], LINEN8, [300, -400], { edge: 0.02 });
      type(c, 'BURGER', 0, 96, { size: 66, color: '#3a1f4c', align: 'center' });
    }, flutter);
  }
  part(ctx, plank(-60, 10, W + 120, 38, 6), TIN, [300, -500], { edge: 0.14 });
}
const turnedAt = (index, t, s) => lin(0, 0.72, (t - (s.a - 0.35)) / BEAT - index);
const COLUMNS = 6;
function sameBurger(ctx, t, s) {
  ctx.drawImage(griddle(), -100, -100);
  const night = s2(lin(s.w('all') - 0.55, s.w('night') + 0.25, t));
  sunPatch(ctx, [[260 + 500 * night, 200], [760 + 500 * night, 200], [1240 + 700 * night, 1080], [640 + 700 * night, 1080]], 0.42 * (1 - night));
  const now = (t - (s.a - 0.35)) / BEAT;
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < COLUMNS; column++) {
      const index = row * COLUMNS + column - 5; // the first ones have been turned before we come
      patty(ctx, ...spotAt(column, row), GRID.r, turnedAt(index, t, s));
    }
  }
  // the spatula goes from one to the next without looking up
  const at = clamp(now + 5, 0, 23.99);
  const [from, to] = [Math.floor(at), Math.min(23, Math.floor(at) + 1)];
  const go = s2(lin(0.55, 1, at % 1));
  const spots = [from, to].map((index) => spotAt(index % COLUMNS, Math.floor(index / COLUMNS)));
  const flick = Math.sin(Math.PI * clamp((at % 1) / 0.5));
  const [x, y] = [mix(spots[0][0], spots[1][0], go) + 26, mix(spots[0][1], spots[1][1], go) + 52 - 26 * flick];
  const way = -2.18 - 0.16 * flick;
  const lamp = [300, -900];
  const blade = (points) => put(points, [x, y], way);
  lies(ctx, put(plank(-500, -16, 480, 32, 10), [x + 40, y + 60], way), 0.35);
  part(ctx, blade(plank(-250, -9, 230, 18, 6)), SOOT, lamp, { edge: 0.1 });
  part(ctx, blade(even([[-36, -26, 1], [20, -62, 1], [82, -62, 1], [82, 62, 1], [20, 62, 1], [-36, 26, 1]], 80, 0.2)), TIN, lamp, { edge: 0.05 });
  for (const k of [-34, 0, 34]) form(ctx, blade(plank(20, k - 6, 48, 12, 6)), '#2f2755');
  const hand = [x - Math.cos(way) * 330, y - Math.sin(way) * 330];
  handT(ctx, ...hand, 1.5, { who: armsOf(COOKS.same), pose: 'hook', angle: way, lamp, arm: 620, armR: [36, 66] });
  orders(ctx, t, s);
  veil(ctx, '#0d1040', 0.5 * night);
  if (night > 0) form(ctx, [[960, 170], [1330, 170], [1720, 1080], [1240, 1080]], null, sh(960, 170, 1700, 1080, '#7f9af0', 0.3 * night, 1.2));
}

// ── 8.03: whatever the market had ──
const CELL = { x: 585, y: 542, dx: 250, dy: 212 }; // the four middle columns and the two middle rows of the grill lie exactly here
const CRATE = { x: 446, y: 420, w: 1028, h: 462 };
const HAD = [(c, x, y) => artichoke(c, x, y - 4, 178, { angle: 0.12 * Math.sin(x), lamp: [1700, 60] }), (c, x, y) => mushrooms(c, x, y + 4, 196, { angle: 0.1 * Math.sin(x + 2), lamp: [1700, 60] }), (c, x, y) => {
  for (const [px, py, r, k] of [[-66, 40, 0.5, 0], [-10, 48, -0.3, 1], [58, 38, 0.8, 2], [-40, -44, -0.7, 1], [40, -50, 0.4, 0]]) form(c, put(even([[-30, 6], [-14, -18], [16, -20], [32, 2], [12, 20], [-16, 20]], 30, 0.2), [x + px, y + py], r), ['#cfd6f4', '#a9b4e6', '#e8e8fb'][k], sh(x + px - 20, y + py - 20, x + px + 30, y + py + 30, '#ffffff', 0.6));
}];
const mornings = (s) => [s.a - 9, s.w('whatever') + 0.32, s.w('that') + 0.02]; // when each day comes in
function market(ctx, t, s, sun) {
  const lamp = [1560, 330];
  wall(ctx, 'station 8 market sky', (x, y) => 0.42 + 0.5 * around(1560, 420, 900, 0.7, 1.3)(x, y) - 0.12 * lin(500, 0, y), APRICOT);
  const high = Math.sin(Math.PI * clamp(sun)) ** 0.7; // it comes up behind the roofs and goes down behind them
  const y = 560 - 420 * high;
  if (high > 0) halo(ctx, 1330 + 420 * sun, y, 460, P.g1, 0.8 * high, { grain: 0.3 });
  form(ctx, oval([1330 + 420 * sun, y], 74, 74, 0, 60), '#fff6d6');
  // roofs and stalls far away
  form(ctx, [[-60, 470], [120, 380], [260, 440], [260, 350], [420, 280], [580, 350], [580, 430], [860, 430], [1000, 366], [1140, 430], [1300, 430], [1300, 380], [1470, 320], [1640, 380], [1640, 450], [1980, 420], [1980, 700], [-60, 700]], '#b8716a', sh(1700, 300, 700, 620, '#efb27e', 0.8));
  form(ctx, plank(-60, 560, W + 120, 600), '#7c4866', sh(1700, 560, 900, 900, '#d98f6a', 0.75));
  // the awning, right over our heads
  for (let i = 0; i < 11; i++) {
    const [a, b] = [-60 + i * 190, 130 + i * 190];
    const drop = 6 * osc(t, 1, i * 0.5);
    part(ctx, even([[a, -40, 1], [b, -40, 1], [b, 96, 1], [(a + b) / 2, 142 + drop], [a, 96, 1]], 50, 0.6), i % 2 ? LINEN8 : matter('#c9744f', '#ffcf94', '#6b3554', '#fff0cc'), lamp, { edge: 0.05 });
  }
  for (const x of [70, 1840]) part(ctx, plank(x, 60, 26, 900, 6), TIMBER_DARK, lamp, { edge: 0.12 });
}
/** One look into the crate: the days slide through its boxes like the wheels of a slot machine */
function crate(ctx, t, s) {
  const lamp = [1700, 60];
  const starts = mornings(s);
  part(ctx, plank(CRATE.x - 26, CRATE.y - 22, CRATE.w + 52, CRATE.h + 40, 8), TIMBER, lamp, { edge: 0.015, wrap: 0.4 });
  for (let row = 0; row < 2; row++) {
    for (let column = 0; column < 4; column++) {
      const [x, y] = [CELL.x + column * CELL.dx, CELL.y + row * CELL.dy];
      const [w, h] = [CELL.dx - 22, CELL.dy - 20];
      inside(ctx, (c) => c.rect(x - w / 2, y - h / 2, w, h), (c) => {
        form(c, plank(x - w / 2, y - h / 2, w, h), '#4a2a4e', sh(x + w / 2, y - h / 2, x - w / 2, y + h / 2, '#8d5262', 0.5));
        form(c, plank(x - w / 2, y - h / 2, w, 60), null, sh(x, y - h / 2, x, y - h / 2 + 60, '#1d1540', 0.8));
        starts.forEach((start, day) => {
          const come = bk(lin(start + column * 0.05 + row * 0.03, start + column * 0.05 + row * 0.03 + 0.3, t), 1.1);
          const next = starts[day + 1] ?? Infinity;
          const leave = s2(lin(next + column * 0.05 + row * 0.03, next + column * 0.05 + row * 0.03 + 0.2, t));
          if (come <= 0 || leave >= 1) return;
          HAD[day](c, x, y - (1 - come) * 230 + leave * 230);
        });
      });
    }
  }
  form(ctx, plank(CRATE.x - 26, CRATE.y + CRATE.h - 8, CRATE.w + 52, 26, 4), null, sh(0, CRATE.y + CRATE.h + 20, 0, CRATE.y + CRATE.h - 14, TIMBER.dark, 0.7));
  for (const [x, y] of [[CRATE.x - 12, CRATE.y - 8], [CRATE.x + CRATE.w + 12, CRATE.y - 8], [CRATE.x - 12, CRATE.y + CRATE.h + 4], [CRATE.x + CRATE.w + 12, CRATE.y + CRATE.h + 4]]) form(ctx, oval([x, y], 5), '#3a2350');
}
const FISHY = [960, 652, 470]; // where the fish lies when it has come
function marketDay(ctx, t, s) {
  const starts = mornings(s);
  const day = starts.findLastIndex((start) => t >= start - 0.1);
  const from = [s.a - 0.6, starts[1] - 0.1, starts[2] - 0.1][day];
  const until = [starts[1] - 0.1, starts[2] - 0.1, s.b + 1.2][day];
  const sun = lin(from, until, t);
  market(ctx, t, s, day === 0 ? 0.3 + 0.7 * sun : sun);
  // she bends down differently every time
  const lean = kf(t, [[s.a - 0.3, -10], [starts[1], -30, s2], [starts[1] + 0.35, 46, s2], [starts[2], 40, s2], [starts[2] + 0.4, 0, s2]]);
  const nod = kf(t, [[s.a, -0.3], [starts[1] + 0.3, -0.9, s2], [starts[2], -0.8, s2], [starts[2] + 0.36, 0.25, s2]]);
  const turn = kf(t, [[s.a, -0.45], [starts[1] + 0.3, 0.5, s2], [starts[2], 0.42, s2], [starts[2] + 0.36, 0, s2]]);
  const dip = kf(t, [[s.a, 0], [starts[1] + 0.3, 46, s2], [starts[2], 40, s2], [starts[2] + 0.36, -14, s2]]);
  const [x, y, h] = [960, 976 + dip, 840];
  const lamp = [1700, 60];
  personF(ctx, x, y, h, { ...COOKS.market, t, arms: 'none', lean, nod, turn, l: 0.3, r: 1, shade: 0.7 });
  const [hx, hy, wide] = hatOn(x, y, h);
  chefHat(ctx, hx + lean * 0.9 + turn * 12, hy - 6 * nod, wide, { lamp, angle: 0.1 * turn - lean * 0.0012, squash: 0.35 * ring(t - starts[1] - 0.2, 2.5, 5) + 0.35 * ring(t - starts[2] - 0.25, 2.5, 5) });
  const lift = s2(lin(starts[2] + 0.16, starts[2] + 0.4, t));
  const reach = [
    kf(t, [[s.a, [640, 412]], [starts[1] - 0.05, [650, 404], s2], [starts[1] + 0.35, [716, 412], s2], [starts[2] - 0.02, [700, 400], s2], [starts[2] + 0.36, [636, 588], s2]]),
    kf(t, [[s.a, [1290, 408]], [starts[1] - 0.05, [1280, 398], s2], [starts[1] + 0.35, [1270, 412], s2], [starts[2] - 0.02, [1250, 400], s2], [starts[2] + 0.36, [1284, 588], s2]]),
  ];
  // the crate stands on a table with a cloth
  const cloth = Array.from({ length: 41 }, (_, i) => [220 + i * 37, 1130]);
  part(ctx, [[220, 872], [1700, 872], ...cloth.reverse()], matter('#6d4f86', '#e8a98a', '#2f1f4e', '#ffe0b8'), lamp, { edge: 0.02, wrap: 0.5 });
  for (let i = 1; i < 14; i++) form(ctx, [[220 + i * 106, 900], [228 + i * 106, 900], [242 + i * 106 + 4 * osc(t, 1, i), 1130], [208 + i * 106, 1130]], rgba('#2f1f4e', 0.5));
  part(ctx, plank(204, 862, 1512, 20, 6), TIMBER_DARK, lamp, { edge: 0.2 });
  crate(ctx, t, s);
  const arrives = bk(lin(starts[2], starts[2] + 0.34, t), 1.1);
  const swim = 0.6 * ring(t - starts[2] - 0.3, 2.6, 3);
  if (arrives > 0) {
    if (lift > 0.6) lies(ctx, put(oval([0, 0], 440, 60), [FISHY[0] - 40, FISHY[1] + 60]), 0.4);
    fish(ctx, FISHY[0], FISHY[1] - (1 - arrives) * 760, 2 * FISHY[2], { lamp, flap: swim, angle: -0.02 });
  }
  reach.forEach((wrist, i) => {
    const far = Math.hypot(wrist[0] - x - lean * 0.8 - (i ? 74 : -74), wrist[1] - y + 0.72 * h);
    armTo(ctx, [x + lean * 0.8, y, h], COOKS.market, [wrist[0], wrist[1] + 4 * osc(t, 1, i * 3)], { from: [i ? 88 : -88, -720], bend: i ? 1 : -1, flip: !i, lamp, pose: lift > 0.5 ? 'cup' : 'reach', turn: i ? 0.5 : -0.5, long: [0.53 * far, 0.53 * far], thick: 0.94 });
  });
}

// ── the ways between them ──
const GRILL = [960, 648, 500]; // the four times two in the middle
/** The lid of the quiet box from above is the steel of the grill */
const lidToGrill = through8(creptTo(0.03, [LEFT, PASS - 200, 170]), creptTo(0.02, [960, 620, 804]), {
  m: [960, 560, 860], lead: 0.62, dur: 1.15, edge: boxed(0.6, 0.06),
  draw: (c, [x, y, r], v) => {
    const a = lin(0.04, 0.2, v) * (1 - lin(0.5, 0.72, v));
    if (a <= 0) return;
    c.save();
    c.globalAlpha *= a;
    const flat = mix(0.44, 0.6, s2(lin(0, 0.5, v)));
    const steel = { ...BOX.apricot, ground: mixHex(BOX.apricot.ground, '#2f2755', Math.round(8 * lin(0.2, 0.5, v)) / 8) };
    part(c, plank(x - r, y - r * flat, 2 * r, 2 * r * flat, r * 0.1), steel, [x - 900, y - 1200], { edge: 0.03, wrap: 0.4 });
    const grip = 1 - lin(0.28, 0.45, v);
    if (grip > 0) part(c, capsule([x - r * 0.34 * grip, y], [x + r * 0.34 * grip, y], r * 0.07 * grip + 1), SOOT, [x - 900, y - 1200], { edge: 0.18 });
    c.restore();
  },
});
/** Eight burgers stay where they are and are what lies in the eight boxes of the crate */
const grillToCrate = through8(creptTo(0.02, GRILL), creptTo(0.03, GRILL), {
  m: [960, 640, 640], lead: 0.55, dur: 1.05, edge: boxed(0.44, 0.02),
  draw: (c, [x, y, r], v) => {
    const k = r / 500;
    const a = lin(0.02, 0.12, v) * (1 - lin(0.86, 0.98, v));
    if (a <= 0) return;
    c.save();
    c.globalAlpha *= a;
    for (let row = 0; row < 2; row++) for (let column = 0; column < 4; column++) {
      const [px, py] = [x + (column - 1.5) * 250 * k, y + (row - 0.5) * 212 * k];
      const swap = s2(lin(0.36 + column * 0.03 + row * 0.02, 0.56 + column * 0.03 + row * 0.02, v));
      scaled(c, px, py, k, (q) => { if (swap < 0.5) patty(q, 0, 0, GRID.r * Math.cos(Math.PI * swap), 1); else artichoke(q, 0, -4, Math.max(4, 178 * -Math.cos(Math.PI * swap)), { angle: 0.12 * Math.sin(CELL.x + column * CELL.dx), lamp: [1700, 60] }); });
    }
    c.restore();
  },
});

export { FISHY, FISH, SCALES };
export default (T, onwards) => [
  { id: '8.01', pre: T.G('two people with the same job') - T.MR(4), draw: creep(0.03, sameName), out: lidToGrill },
  { id: '8.02', draw: creep(0.02, sameBurger), out: grillToCrate },
  { id: '8.03', draw: creep(0.03, marketDay), out: onwards },
];
