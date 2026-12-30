// 6.24 to 6.30: the meal with its tag, the tower of plates, the procession on the hill, your evening in the fridge, the egg of the bet, and the cloth as an axis of time that ends before “Never.”
import { clamp, even, form, H, halo, kf, limb, lin, mix, morph, orb, osc, personF, personS, q4, resample, rgba, ring, s2, scaled, sh, spline, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { between, capsule, card, CAST, CHINA, eveningSlice, GOLD, matter, other, oval, part, plank, put, robotS, ROBOT_STRIDE, SHELL } from './signs.mjs';
import { food } from './hook-food.mjs';
import { NEVER, neverLine, neverTable, TOPS_OF } from './hook-never.mjs';
import { armTo, around, dateEgg, ledge, shade, SKY, STEEL, wall, WOODS } from './s6.mjs';
import { carton, wander } from './s4.mjs';
import { flight } from './s6-fly.mjs';
import { PLATE24, TAG, testTable } from './s6-tag.mjs';
import tower, { moonAt, MOON_R, PLATE_HALF, topPlate } from './s6-tower.mjs';
import { land } from './s7-land.mjs';
import { roadAhead } from './s7-road.mjs';

// ── the plate ──
const WHITE = matter('#f6ecd2', '#ffffff', '#c4aecb', '#ffffff');
const YOLK = matter('#efb93a', '#fff0a0', '#a86428', '#fffbe0');
const blot = (x, y, size, angle) => even(put([[-34, 0], [-26, -22], [-4, -26], [18, -30], [32, -12], [30, 10], [14, 24], [-10, 22], [-26, 20]], [x, y], angle, size), 70);
/** The meal of the opening scene, in units of the plate: 100 = its radius */
function meal(c, at) {
  for (const [x, y, a] of [[-44, 22, 0.4], [-30, 44, 1.2], [40, -34, 2.2], [48, 6, 0.8], [6, 54, 1.9]]) part(c, even(put([[-15, 0, 1], [0, -6], [15, 0, 1], [0, 6]], [x, y], a), 30), matter('#4f9a7e', '#d9f2b4', '#1f4a5c', '#f6ffe0'), at, { edge: 0.1 });
  for (const [x, y, size, angle, r] of [[-20, -14, 1.05, 0.2, 12.5], [24, 20, 0.95, 2.4, 11.5]]) {
    part(c, blot(x, y, size, angle), WHITE, at, { edge: 0.06 });
    part(c, oval([x, y - 2], r), YOLK, at, { edge: 0.08 });
  }
  for (const [kind, x, y, w, a] of [['tomato', 30, -36, 27, 0.4], ['tomato', -52, 8, 23, 1.6], ['mushroom', -28, 40, 30, 0.5], ['mushroom', 8, -48, 26, -0.4], ['mushroom', 54, -8, 24, 1.1]]) food(c, kind, x, y, w, { angle: a, lamp: at, shadow: 0.05 });
}
/** The plate with that meal, seen from slightly above. r = its radius in px, flat = its height against its width */
function served(ctx, x, y, r, flat, lamp) {
  const size = r / 100;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size * flat);
  const at = [(lamp[0] - x) / size, (lamp[1] - y) / size / flat];
  form(ctx, oval([6, 26], 98, 92, 0, 60), rgba('#4b4590', 0.4));
  part(ctx, oval([0, 7], 100, 100, 0, 90), { ...CHINA, ground: CHINA.dark }, at, { edge: 0 });
  part(ctx, oval([0, 0], 100, 100, 0, 90), CHINA, at, { edge: 0.02, wrap: 0.36 });
  part(ctx, oval([0, 0], 76, 76, 0, 90), CHINA, [-at[0], -at[1]], { edge: 0.02, wrap: 0.16, dark: 0.4 });
  ctx.scale(0.9, 0.9);
  meal(ctx, at);
  ctx.restore();
}

// ── 6.24: a test, not a product ──
const tagged = testTable(served);
// ── 6.25: every night, without fail ──
const plateToTower = (next) => ({
  k: 'fn', lead: 0.42, dur: 1.0,
  fn(ctx, u, before, after, t) {
    const [x, y] = topPlate(t, next.s);
    flight(ctx, u, before, after, { a: PLATE24, b: [x, y - 10, PLATE_HALF], m: [960, 500, 520], edge: (r) => oval([0, 0], r, r * 0.28, 0, 90) });
  },
});

// ── 6.26: one of the last ──
const CREST = spline([[-160, 566], [180, 552], [560, 520], [980, 566], [1420, 668], [1800, 800], [2120, 930]], 200);
const crestAt = (x) => { const i = CREST.findIndex(([px]) => px >= x); const [a, b] = [CREST[Math.max(0, i - 1)], CREST[Math.max(1, i)]]; return mix(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1)); };
const SUN26 = [250, 300];
const MARCH = [
  { x: 1560, h: 520, load: 'carton' }, { x: 1130, h: 380, load: 'metal' }, { x: 800, h: 280, load: 'parcel' }, { x: 540, h: 214, load: 'broom' }, { x: 214, h: 92, load: 'pan' },
];
const marchAt = (i, t, s) => MARCH[i].x + (t - s.a) * MARCH[i].h * 0.16;
/** The pan of the last one as [x, y, r] */
const panSpot = (t, s) => { const x = marchAt(4, t, s); const { h } = MARCH[4]; return [x + 0.42 * h, crestAt(x) - 0.62 * h, 0.17 * h]; };
const THINGS = {
  carton: (c) => carton(c, 40, 40, 250, { lamp: [-600, -700] }),
  metal: (c) => part(c, [[-90, -190], [120, -230], [130, 150], [-80, 190]], STEEL, [-600, -700], { edge: 0.04 }),
  parcel: (c) => { part(c, plank(-70, -90, 220, 170, 6), matter('#8f86c4', '#f0dce4', '#4b4590', '#fff0d8'), [-600, -700], { edge: 0.04 }); form(c, plank(28, -90, 22, 170), '#e9dfee'); },
  broom: (c) => { part(c, capsule([0, 300], [30, -300], 9), WOODS.pale, [-600, -700]); part(c, [[-54, 300], [50, 306], [70, 420], [-80, 414]], matter('#5fb6c9', '#dff8f4', '#2f5f9a', '#ffffff'), [-600, -700], { edge: 0.05 }); },
  pan: (c) => { part(c, capsule([-10, 10], [90, -10], 10), GOLD, [-600, -700]); part(c, oval([190, -20], 160, 150), GOLD, [-600, -700], { edge: 0.08 }); part(c, oval([190, -20], 118, 110), { ...GOLD, ground: '#c9862e' }, [600, 700], { edge: 0.04 }); },
};
function hill(ctx, t, s) {
  wall(ctx, 'the sky over the hill', (x, y) => 0.1 + 0.55 * clamp(y / 760) + 0.6 * around(...SUN26, 760, 0.8)(x, y), SKY);
  halo(ctx, ...SUN26, 520, '#fff2d0', 0.9);
  form(ctx, oval(SUN26, 92, undefined, 0, 70), '#fffdf0');
  form(ctx, spline([[-140, 640], [300, 600], [900, 660], [1500, 600], [2060, 660]], 60).concat([[2060, 1200], [-140, 1200]]), '#aebbe8', sh(200, 600, 1100, 800, '#fff0d8', 0.8));
  MARCH.forEach(({ h, load }, i) => {
    const x = marchAt(i, t, s);
    const y = crestAt(x) + 0.02 * h;
    const last = i === 4;
    if (last) halo(ctx, ...panSpot(t, s).slice(0, 2), 130, '#ffd884', 0.5 + 0.5 * lin(s.w('last') - 0.2, s.w('last') + 0.1, t));
    robotS(ctx, x, y, h, { who: SHELL.day, lamp: SUN26, ph: x / (ROBOT_STRIDE * h), amp: 0.8, mind: 0.6, near: { to: load === 'broom' ? [150, -520] : [250, -560], pose: 'closed' }, far: { to: load === 'broom' ? [160, -640] : [300, -600], pose: 'cup' } });
    scaled(ctx, x + (load === 'broom' ? 0.17 : 0.31) * h, y - 0.62 * h - 0.01 * h * Math.abs(Math.sin((x / (ROBOT_STRIDE * h)) * 2 * Math.PI)), h / 1000, THINGS[load]);
  });
  const ground = CREST.concat([[2120, 1240], [-160, 1240]]);
  form(ctx, ground, '#8f86c4', sh(300, 480, 900, 980, '#f0d8dc', 0.9), sh(1700, 1240, 900, 700, '#5a5296', 0.7));
  // long shadows run towards us
  MARCH.forEach(({ h }, i) => {
    const x = marchAt(i, t, s);
    const y = crestAt(x) + 0.02 * h;
    form(ctx, [[x - 0.05 * h, y], [x + 0.09 * h, y + 3], [x + 0.62 * h, y + 0.62 * h], [x + 0.36 * h, y + 0.66 * h]], null, sh(x, y, x + 0.4 * h, y + 0.6 * h, '#4b4590', 0.6));
  });
  for (let i = 0; i < 16; i++) { // tufts of grass, near ones large
    const x = 90 + i * 122;
    const y = crestAt(x) + 110 + 210 * ((i * 0.618) % 1);
    for (const lean of [-0.5, -0.1, 0.35]) form(ctx, limb(spline([[x, y], [x + 16 * lean, y - 20], [x + 44 * lean + 3 * osc(t, 0.8, i), y - 40]], 8), [4, 3, 0.8]), rgba('#5a5296', 0.75));
  }
}
/** While the tower tips, the moon in the window comes near and is the low sun over the hill */
const towerToHill = {
  k: 'fn', lead: 0.36, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    flight(ctx, u, before, after, {
      a: [...moonAt(t, s), MOON_R], b: [...SUN26, 92], m: [900, 430, 176],
      carrier(c, [x, y, r], v) {
        const there = clamp((v - 0.06) / 0.1) * (1 - lin(0.72, 0.94, v));
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        part(c, oval([x, y], r * 1.01), between(matter('#f6e0a4', '#fff6cf', '#c9a08c', '#ffffff'), matter('#ffe08a', '#fff4c4', '#f3a86c', '#ffffff'), lin(0.3, 0.7, v)), [x - r, y - 2 * r], { edge: 0.05 });
        c.restore();
      },
    });
  },
};

// ── 6.27: it has to wait ──
const SHELF = 806;
const SLICE = { x: 960, y: 858, r: 470, angle: -0.68, flat: 0.62 }; // its middle on the shelf, its length, how flat it lies
const HELD27 = [980, 760];
const COLD = matter('#cfdcf6', '#ffffff', '#8f9fd6', '#ffffff');
function fridge(ctx, t, s) {
  const laid = s.w('back') + 0.12;
  const shut = q4(lin(laid + 0.35, laid + 1.12, t));
  const dark = s2(lin(laid + 1.02, laid + 1.24, t));
  const lamp = [960, -200];
  wall(ctx, 'your kitchen from the fridge', (x, y) => 0.34 + 0.62 * around(1300, 260, 900, 0.8)(x, y));
  // your kitchen behind you
  part(ctx, plank(1190, 120, 330, 300, 8), WOODS.white, [1300, -400], { edge: 0.04 });
  form(ctx, plank(1212, 142, 286, 256), '#a9a2e0', sh(0, 400, 0, 180, '#ffd9b8', 0.95));
  form(ctx, plank(1350, 142, 10, 256), '#e6def0');
  part(ctx, plank(240, 300, 420, 20, 4), WOODS.pale, [1300, -400], { edge: 0.1 });
  // you put it in
  const put0 = s2(lin(s.a - 0.35, laid, t));
  const leave = s2(lin(laid + 0.05, laid + 0.5, t));
  const y0 = 1430;
  const you = [980 + 40 * leave, y0, 1250];
  halo(ctx, 960, 40, 620, '#ffffff', 0.6 * (1 - dark)); // the lamp shines past you, it does not lie on your hair
  personF(ctx, ...you, { ...CAST.you, t, arms: 'none', nod: -0.5 + 0.3 * leave, l: 0.3, r: 1 });
  const at0 = [mix(HELD27[0], SLICE.x, put0), mix(HELD27[1], SLICE.y, put0)];
  const size = mix(0.8, 1, put0);
  // the inside of the fridge
  const wallOf = (points, ground) => part(ctx, points, { ...COLD, ground }, lamp, { edge: 0.01, wrap: 0.4 });
  wallOf([[-20, -20], [330, 70], [330, 940], [-20, H + 20]], '#b9c8ee');
  wallOf([[W + 20, -20], [1590, 70], [1590, 940], [W + 20, H + 20]], '#c9d6f6');
  wallOf([[-20, -20], [W + 20, -20], [1590, 70], [330, 70]], '#e4ecff');
  form(ctx, plank(700, 14, 520, 34, 14), '#ffffff', orb(960, 30, 300, '#ffffff', 1));
  halo(ctx, 960, 30, 210, '#ffffff', 0.5 * (1 - dark));
  // the glass shelf we stand on
  form(ctx, [[330, SHELF], [1590, SHELF], [W + 20, H + 20], [-20, H + 20]], rgba('#dfe9ff', 0.94), sh(960, 1080, 960, SHELF, '#ffffff', 0.7));
  part(ctx, plank(330, SHELF - 10, 1260, 18, 4), STEEL, lamp, { edge: 0.12 });
  // what else is in here
  jar(ctx, 236, 1010, 190, matter('#7fa86a', '#eaf6c4', '#3a6a6a', '#ffffff'), lamp);
  jar(ctx, 1700, 1022, 210, matter('#c98a54', '#ffe2b4', '#7a4a5a', '#fff6dc'), lamp);
  // your evening, wrapped up
  const slice = () => {
    shade(ctx, oval([at0[0] + 10, at0[1] + 40], 280, 165), 0.4 * put0, '#4a5aa4');
    scaled(ctx, ...at0, size, (c) => {
      c.scale(1, mix(0.8, SLICE.flat, put0));
      wrapped(c, t);
    });
  };
  const hands = () => {
    for (const side of [-1, 1]) {
      const wide = mix(276 * size, 330, lin(0, 0.4, leave));
      armTo(ctx, you, CAST.you, [at0[0] + side * mix(wide, 210, lin(0.4, 1, leave)), at0[1] + mix(-8, -90, lin(0.3, 1, leave))], { lamp, from: [side * 104, -752], bend: side, pose: leave > 0.4 ? 'rest' : 'cup', flip: side > 0, turn: side * 0.9 });
    }
  };
  if (leave > 0.45) hands();
  // the door swings shut behind it. In its tray stands an egg that we know
  if (shut > 0) door(ctx, shut, lamp);
  slice();
  if (leave <= 0.45) hands();
  if (dark > 0) {
    form(ctx, plank(-20, -20, W + 40, H + 40), rgba('#20266e', 0.5 * dark), orb(1180, 440, 760, '#8f9cf0', 0.3 * dark));
  }
}
/** The golden slice in cling film, round 0, 0 */
function wrapped(c, t) {
  eveningSlice(c, SLICE.r * 0.56, 0, SLICE.r, { angle: SLICE.angle, thick: 9, lamp: [200, -900] });
  const film = even([[-270, 20], [-262, -120], [-196, -286], [-60, -262], [120, -130], [316, 6], [330, 70], [190, 168], [-30, 296], [-186, 330], [-250, 180]], 90);
  form(c, film, 'rgba(226,238,255,.24)', sh(-250, -250, 60, 100, '#ffffff', 0.4));
  c.save();
  c.globalAlpha *= 0.85;
  for (const line of [[[-236, -60], [-150, -90], [-60, -210]], [[-196, -230], [-120, -150], [-20, -160]], [[60, -140], [130, -60], [290, 20]], [[-130, 280], [0, 150], [150, 150]], [[-240, 130], [-160, 130], [-140, 280]], [[300, 14], [250, 50], [260, 100]]]) form(c, limb(spline(line, 10), [0.8, 3.6, 0.8]), '#ffffff');
  form(c, limb(spline([[-226, -130], [-180, -236 + 2 * osc(t, 1, 1)], [-70, -236]], 12), [1, 8, 1]), 'rgba(255,255,255,.85)');
  c.restore();
}
function jar(ctx, x, y, w, light, lamp) {
  shade(ctx, oval([x, y], w * 0.62, 14), 0.35, '#4a5aa4');
  part(ctx, plank(x - w / 2, y - w * 1.25, w, w * 1.25, w * 0.14), light, lamp, { edge: 0.05 });
  part(ctx, plank(x - w * 0.46, y - w * 1.46, w * 0.92, w * 0.24, 8), STEEL, lamp, { edge: 0.08 });
  part(ctx, plank(x - w * 0.36, y - w * 0.9, w * 0.72, w * 0.5, 4), CHINA, lamp, { edge: 0.05 });
}
const DOOR_EGG = [1236, 470, 150]; // x, y, width of the egg when the door is shut
function door(ctx, shut, lamp) {
  const hinge = 1590;
  const at = (x) => hinge - (hinge - x) * shut; // it comes from the right, its free edge moves to the left
  const grow = (x) => 1 + 0.32 * Math.sin(Math.PI * shut) * ((hinge - x) / 1260);
  const quad = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [at(x), 505 + (y - 505) * grow(x)]);
  part(ctx, quad(330, 70, 1590, SHELF - 10), { ...COLD, ground: '#d4e0f8' }, lamp, { edge: 0.01, wrap: 0.5 });
  for (const y of [330, 560]) {
    form(ctx, quad(420, y, 1500, y + 26), '#aebfe8');
    form(ctx, quad(420, y - 40, 1500, y - 30), 'rgba(255,255,255,.7)');
  }
  // bottles in the lower tray, eggs in the upper one
  for (const [x, w, h, light] of [[500, 96, 250, matter('#6d86d8', '#dfe8ff', '#2f3f94', '#ffffff')], [640, 80, 200, matter('#c98a54', '#ffe2b4', '#7a4a5a', '#fff6dc')], [770, 110, 170, matter('#5fb6c9', '#dff8f4', '#2f5f9a', '#ffffff')]]) part(ctx, quad(x - w / 2, 560 - h, x + w / 2, 560), light, lamp, { edge: 0.05 });
  for (const x of [560, 700, 840, 980]) scaled(ctx, at(x), 505 + (292 - 505) * grow(x), 1, (c) => { c.scale(Math.max(0.05, shut), 1); part(c, put(oval([0, 0], 44, 54), [0, 0]), CHINA, [lamp[0] - x, lamp[1] - 290], { edge: 0.05 }); });
  const [ex, ey, ew] = DOOR_EGG;
  scaled(ctx, at(ex), 505 + (ey - 505) * grow(ex), 1, (c) => { c.scale(Math.max(0.05, shut), 1); dateEgg(c, 0, 0, ew, { lamp: [lamp[0] - ex, lamp[1] - ey] }); });
  form(ctx, quad(1120, 540, 1356, 566), '#aebfe8', sh(0, 540, 0, 566, '#ffffff', 0.4));
}
const panToSlice = {
  k: 'fn', lead: 0.36, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    const goal = [...HELD27, 215];
    flight(ctx, u, before, after, {
      a: panSpot(t, s), b: goal, m: [960, 540, 330],
      carrier(c, [x, y, r], v) {
        const there = clamp(v / 0.1) * (1 - lin(0.56, 0.78, v));
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const share = s2(lin(0.16, 0.5, v));
        const round = resample(oval([0, 0], 1, 1, 0, 90), 90);
        const wedge = resample([[1.05, 0.3], [-0.9, -0.62], [-1.05, 0.1], [-0.8, 0.62], [-0.2, 0.75]], 90);
        part(c, morph(round, wedge, share).map(([px, py]) => [x + r * px, y + r * py]), GOLD, [x - 300, y - 700], { edge: 0.06 });
        c.restore();
      },
    });
  },
};

// ── 6.28: he may well win ──
const EGG28 = [566, 386, 396];
const SEAT = 28 / 76; // how far under the middle of the egg its cup begins, in widths of the egg
const TABLE28 = 846;
const LAMP28 = [260, -260];
function eggcup(ctx, x, y, w, lamp) {
  // y = where the egg sits in it
  const size = w / 76;
  const light = matter('#7f9fd0', '#eef4ff', '#3f56a4', '#ffffff');
  part(ctx, [[-34, -2, 1], [-30, 18], [-14, 36], [-7, 46], [-9, 54], [-26, 60, 1], [26, 60, 1], [9, 54], [7, 46], [14, 36], [30, 18], [34, -2, 1]].reduce((all, p) => [...all, [x + p[0] * size, y + p[1] * size, p[2]]], []), light, lamp, { edge: 0.05 });
  part(ctx, oval([x, y - 2 * size], 34.5 * size, 5.5 * size, 0, 50), light, lamp, { edge: 0.05 });
}
function win(ctx, t, s) {
  const lay = s2(lin(s.w('win') - 0.3, s.w('bet') + 0.06, t));
  const zoom = mix(1, 1.045, s2(lin(s.a, s.b, t)));
  scaled(ctx, 600 * (1 - zoom), 560 * (1 - zoom), zoom, (c) => {
    wall(c, 'his breakfast', (x, y) => 0.2 + 0.76 * around(260, 160, 1100, 0.85)(x, y));
    part(c, plank(700, 90, 330, 420, 10), WOODS.white, LAMP28, { edge: 0.03 });
    form(c, plank(724, 114, 282, 370), '#a9c0f4', sh(0, 480, 0, 170, '#fff0d6', 0.95));
    for (const line of [plank(858, 114, 12, 370), plank(724, 292, 282, 12)]) form(c, line, '#e6def0');
    // he
    const he = [1500, 1330, 1130];
    const spoon = [mix(1010, 1086, lay), mix(560, TABLE28 - 14, lay)];
    const hang = mix(-0.62, -0.02, lay) + 0.03 * Math.sin(t * 2.4) * (1 - lay);
    part(c, plank(1700, 380, 40, 760, 14), WOODS.oak, LAMP28, { edge: 0.06 });
    personS(c, ...he, { ...CAST.brooks, t, flip: true, arms: 'none', nod: mix(-0.1, 0.16, lay), l: 0.2, r: 1, front: 0.4, bow: 0.05 });
    // the table
    form(c, plank(-140, TABLE28 + 44, W + 280, 400), '#8f86c4', sh(300, 900, 1500, 1100, '#efdbe2', 0.7));
    ledge(c, -140, TABLE28, W + 280, 44);
    // the egg stands there whole
    shade(c, oval([EGG28[0] + 120, TABLE28 + 3], 260, 16), 0.42);
    dateEgg(c, ...EGG28, { lamp: LAMP28 });
    eggcup(c, EGG28[0], EGG28[1] + SEAT * EGG28[2], EGG28[2], LAMP28);
    // the spoon he does not need today
    if (lay > 0.6) shade(c, oval([spoon[0] - 40, TABLE28], 170, 7), 0.35 * lin(0.6, 1, lay));
    scaled(c, ...spoon, 1, (q) => {
      part(q, limb(spline([[-70, 0], [40, 3], [180, -4]], 20), [7, 5, 9]), STEEL, [-500, -700], { edge: 0.1 });
      part(q, oval([-116, -1], 56, 32 - 14 * lay), STEEL, [-500, -700], { edge: 0.08 });
      part(q, oval([-116, 1], 42, 21 - 12 * lay), { ...STEEL, ground: STEEL.dark }, [500, 700], { edge: 0.05 });
    }, hang);
    const grip = put([[150, -4]], spoon, hang)[0];
    const free = s2(lin(s.w('bet') + 0.1, s.w('bet') + 0.45, t));
    armTo(c, he, CAST.brooks, [mix(grip[0] + 20, 1268, free), mix(grip[1] - 6, TABLE28 - 24, free)], { flipped: true, lamp: LAMP28, bend: -1, pose: free > 0.5 ? 'flat' : 'pinch', flip: true, turn: 0.95 * free });
  });
}
const eggToEgg = {
  k: 'fn', lead: 0.42, dur: 1.0,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, { a: [DOOR_EGG[0], DOOR_EGG[1], DOOR_EGG[2] * 0.62], b: [EGG28[0], EGG28[1], EGG28[2] * 0.62], m: [820, 480, 330], edge: (r) => oval([0, 0], r * 0.82, r, 0, 90) });
  },
};

// ── 6.29 and 6.30: sooner, later, never ──
const FAR = 430; // the far edge of the table
const CLOTH_END = 2300;
const NEVER_SIZE = 0.56;
const TABLE_END = 3395;
const LAMP29 = [500, -300];
const AXIS = 628;
const EGG29 = [1752, 464, 146]; // his egg says AFTER 2036, so it stands at the later end
const cardAt29 = (t, s) => kf(t, [
  [s.a - 0.4, 900], [s.w('notice') + 0.1, 900, s2], [s.w('disagreement') - 0.1, 1210, s2], [s.w('about') - 0.1, 760, s2], [s.r('6.30') + 0.1, 1060, s2], [s.w('isn\'t') + 0.25, 2085, s2], [s.b, 2085],
]);
/** It ends at 1600: there the land of 7.01 fits on without a seam */
const lookAt29 = (t, s) => 1540 * s2(lin(s.r('6.30') - 0.1, s.w('saying') + 0.35, t)) + 60 * lin(s.w('saying'), s.b - 0.72, t);
const letGo = (t, s) => s2(lin(s.w('saying') - 0.05, s.w('never') + 0.12, t));
function axis(ctx, t, s) {
  const cam = lookAt29(t, s);
  const since = t - landed29(s); // seconds since “Never” hit the table
  wall(ctx, 'behind the axis', (x, y) => 0.26 + 0.7 * around(560, 90, 1200, 0.7)(x, y));
  ctx.save();
  ctx.translate(-cam, since > 0 ? 9 * ring(since, 6, 8) : 0);
  // pictures on the wall pass more slowly
  for (const [x, w, h] of [[300, 210, 160], [980, 170, 220], [1640, 260, 170], [2250, 180, 210], [2860, 240, 160]]) {
    const px = x + cam * 0.3;
    if (px - cam > -320 && px - cam < W && px + w < TABLE_END) scaled(ctx, px, 70, 1, (c) => { part(c, plank(0, 0, w, h, 5), WOODS.white, [300, -400], { edge: 0.05 }); form(c, plank(16, 16, w - 32, h - 32), '#b7bfe8', sh(0, h, 0, 20, '#fff0d8', 0.9)); });
  }
  const x = cardAt29(t, s);
  const free = letGo(t, s);
  const push = Math.sin(t * 9) * 2;
  // both stand behind the table and push the same card
  const speed = (cardAt29(t + 0.05, s) - cardAt29(t - 0.05, s)) / 0.1;
  const amp = clamp(Math.abs(speed) / 500);
  const people = [[CAST.brooks, x - 310 - 10 * free, false], [other(4), x + 310 + 10 * free, true]];
  for (const [who, px, flip] of people) {
    personS(ctx, px, 900, 800, { ...who, t, flip, arms: 'none', ph: (flip ? -px : px) / (STRIDE * 800), amp, bow: 0.02 + 0.12 * (1 - free), nod: free * (0.06 + 0.12 * Math.sin((t - s.w('never')) * 5.5 + (flip ? 1.1 : 0))), l: flip ? 0.2 : 1, r: flip ? 1 : 0.3 });
  }
  if (cam < CLOTH_END) cloth29(ctx, cam);
  // the end of the table, and what lies on it
  if (cam + W > CLOTH_END) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(CLOTH_END, FAR - 4, TABLE_END - CLOTH_END, H);
    ctx.clip();
    scaled(ctx, CLOTH_END, FAR - NEVER.edge * NEVER_SIZE, NEVER_SIZE, (c) => neverTable(c, { light: 'day', lamp: [500, -300], word: since >= 0 ? 1 : 0, hit: since }));
    const board = FAR + (H + 116 - NEVER.edge) * NEVER_SIZE; // one more board towards us
    form(ctx, plank(CLOTH_END, board, 1200, 400), '#b2a8da', sh(CLOTH_END + 700, 0, TABLE_END, 0, '#9d93cf', 0.9), sh(CLOTH_END + 300, 0, CLOTH_END, 0, '#9d93cf', 0.7));
    form(ctx, plank(CLOTH_END, board, 1200, 4), rgba('#8f84c0', 0.6));
    form(ctx, plank(CLOTH_END, FAR, 40, H), null, sh(CLOTH_END, 0, CLOTH_END + 40, 0, '#5a5296', 0.45));
    ctx.restore();
    ctx.save();
    ctx.translate(TABLE_END, 0);
    ctx.beginPath();
    ctx.rect(0, -10, W, H + 20);
    ctx.clip();
    ctx.translate(1600 + W - TABLE_END, 0); // where the next picture begins
    land(ctx, t);
    roadAhead(ctx);
    ctx.restore();
    part(ctx, plank(TABLE_END - 12, FAR - 4, 16, H, 2), WOODS.pale, LAMP29, { edge: 0.1 });
  }
  // the egg waits on the cloth
  if (cam < EGG29[0] + 100) {
    const [ex, ey, ew] = EGG29;
    shade(ctx, oval([ex + 26, ey + ew * 1.16], 60, 8), 0.4);
    dateEgg(ctx, ex, ey, ew, { lamp: LAMP29 });
    eggcup(ctx, ex, ey + SEAT * ew, ew, LAMP29);
  }
  // the card and the four hands on it
  const y = AXIS + 34;
  shade(ctx, [[x - 180, y], [x + 180, y], [x + 250, y + 40], [x - 90, y + 40]], 0.4);
  card(ctx, x + push * (1 - free), y - 20 * Math.abs(ring(since, 2.6, 5)), 372, { lamp: LAMP29, turn: 0, tall: 0.5, text: (c) => type(c, 'HOME ROBOT', 0, 7, { size: 17.2, align: 'center', color: '#2b2a68' }) });
  for (const [who, px, flip] of people) {
    const side = flip ? 1 : -1;
    armTo(ctx, [px, 900, 800], who, [x + side * mix(206, 190, free) + push * (1 - free), mix(y - 74, y - 290, free)], { flipped: flip, flip, lamp: LAMP29, bend: flip ? -1 : 1, pose: free > 0.5 ? 'reach' : 'flat', turn: side * 0.9 * free });
  }
  if (since < 0) droppingNever(ctx, 1 + since / FALL29);
  ctx.restore();
}
const FALL29 = 0.34; // seconds from the upper edge of the picture down to the table
const landed29 = (s) => s.w('never') + 0.02;
/** “Never” on its way down, v 0..1. When it has landed, neverTable() draws it at the same spot */
function droppingNever(ctx, v) {
  if (v <= 0) return;
  const { ink, side, shade: under } = TOPS_OF.day;
  const { foot, size, flat } = NEVER;
  const lift = 1900 * (1 - v * v); // it gets faster and faster
  scaled(ctx, CLOTH_END, FAR - NEVER.edge * NEVER_SIZE, NEVER_SIZE, (c) => {
    const line = neverLine(c);
    for (const [text, x] of [['“Never', line.left], ['”', line.end]]) {
      c.save();
      c.translate(x, foot);
      c.scale(1, flat);
      type(c, text, 60 * (1 - v) + 14, 60 * (1 - v) + 30, { size, color: under, a: 0.55 * v * v });
      for (let i = 18; i > 0; i -= 3) type(c, text, 0, i - lift, { size, color: side });
      type(c, text, 0, -lift, { size, color: ink });
      c.restore();
    }
  });
}
const CLOTH29 = matter('#efe5ea', '#fffdf4', '#b9aedd', '#ffffff');
function cloth29(ctx, cam) {
  const [from, to] = [Math.max(-60, cam - 40), Math.min(CLOTH_END, cam + W + 40)];
  form(ctx, plank(from, FAR, to - from, H), CLOTH29.ground, sh(400, 380, 1700, 1100, CLOTH29.lit, 0.85), sh(CLOTH_END + 200, 0, 1500, 0, CLOTH29.dark, 0.5));
  form(ctx, plank(from, FAR - 3, to - from, 7), '#ffffff');
  for (const x of [330, 1010, 1690, 2180]) form(ctx, [[x, FAR + 4], [x + 5, FAR + 4], [x - 120, H + 20], [x - 134, H + 20]], rgba('#b9aedd', 0.45));
  // time runs along it
  form(ctx, plank(90, AXIS - 3, CLOTH_END - 150, 6, 3), '#5a5296');
  for (let i = 0; i <= 22; i++) form(ctx, plank(90 + i * 97.7, AXIS - (i % 5 === 0 ? 24 : 13), 5, i % 5 === 0 ? 48 : 26, 2), '#5a5296');
  for (const [word, x] of [['SOONER', 120], ['LATER', 1128]]) {
    ctx.save();
    ctx.translate(x, 866);
    ctx.scale(1, 0.8);
    for (let i = 9; i > 0; i -= 3) type(ctx, word, 0, i, { size: 216, color: '#b3a6d6' });
    type(ctx, word, 0, 0, { size: 216, color: '#3d3a86' });
    ctx.restore();
  }
}
const eggToCloth = {
  k: 'fn', lead: 0.45, dur: 1.0,
  fn(ctx, u, before, after) {
    const zoom = 1.045;
    flight(ctx, u, before, after, { a: [600 + (EGG28[0] - 600) * zoom, 560 + (EGG28[1] - 560) * zoom, EGG28[2] * 0.62 * zoom], b: [EGG29[0], EGG29[1], EGG29[2] * 0.62], m: [760, 480, 262], edge: (r) => oval([0, 0], r * 0.82, r, 0, 90) });
  },
};
/** Behind the edge is no void but paper: the look simply goes on to the right */
const intoPaper = {
  k: 'fn', lead: 0.75, dur: 1.35,
  fn(ctx, u, before, after) {
    const v = q4(u);
    wander(ctx, v, before, (c) => { // its paper overhangs, and must not lie on the old picture
      c.beginPath();
      c.rect(0, -20, W + 20, H + 40);
      c.clip();
      after(c);
    }, [W, 0]);
  },
};

export default (T, screen = TAG) => [
  { id: '6.24', screen, draw: tagged, out: plateToTower },
  { id: '6.25', draw: tower, out: towerToHill },
  { id: '6.26', draw: hill, out: panToSlice },
  { id: '6.27', draw: fridge, out: eggToEgg },
  { id: '6.28', draw: win, out: eggToCloth },
  { id: '6.29', draw: axis, out: intoPaper },
];
