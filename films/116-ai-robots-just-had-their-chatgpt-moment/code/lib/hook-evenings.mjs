// H.04 to H.07: he knows every drawer, he gives you your evenings back, he takes the pay slip, he works behind every counter.
import { art, at, clamp, even, form, glide, H, halo, lin, mix, mixHex, orb, P, personF, plate, rgba, ring, s2, scaled, sh, soft, W, xo } from '../../../../bausatz/index.mjs';
import { drawersAbove, drawerSpot } from './hook.mjs';
import { around, backdrop, gloom } from './hook-rooms.mjs';
import { disc, handShade, nested, rod, settled, slab, through } from './hook-parts.mjs';
import { nightView } from './hook-home.mjs';
import { BEAM, handNow, steel, trades, worlds } from './hook-trades.mjs';
import { between, BOX, CAST, CHINA, cupTop, dayPlate, eveningSlice, GOLD, handT, label, lunchbox, matter, oval, part, plank, put, robotS, SHELL, shellBetween, trail, YOURS } from './signs.mjs';

// ── H.04: the drawers from above, he never has to ask ──
const GRID = { x: 1010, y: 590, rot: -0.1 };
const LID = drawerSpot('yours', 1, 1); // the drawer with the lids, the last one he opens
const stops = (s) => [
  { at: s.w('ask'), row: 2, i: 3, spot: drawerSpot('yours', 2, 3) },
  { at: s.w('where'), row: 1, i: 3, spot: drawerSpot('yours', 1, 3) },
  { at: s.w('anything') + 0.16, row: 1, i: 1, spot: { ...LID, x: LID.x - 0.31 * 780 + 130 } }, // his fingers lie on the rim of the bright lid
];
/** Where his hand is, in units of the grid: straight lines, exact stops */
function handAt(t, s) {
  const [a, b, c] = stops(s);
  const path = [[a.at - 0.75, 1500, a.spot.y], [a.at - 0.06, a.spot.x, a.spot.y], [a.at + 0.06, a.spot.x, a.spot.y], [b.at - 0.16, a.spot.x, b.spot.y], [c.at - 0.05, c.spot.x, c.spot.y], [c.at + 0.1, c.spot.x, c.spot.y], [c.at + 0.5, 1700, c.spot.y]];
  return [glide(t, path.map(([time, x]) => [time, x])), glide(t, path.map(([time, , y]) => [time, y])), path];
}
const drawers = {
  id: 'H.04',
  draw(ctx, t, s) {
    const all = stops(s);
    const slow = t - s.r('H.04');
    const [x, y, path] = handAt(t, s);
    const lit = (row, i) => {
      const stop = all.find((one) => one.row === row && one.i === i);
      return stop ? at(t, stop.at - 0.1, 0.22) : 0;
    };
    drawersAbove(ctx, { house: 'yours', ...GRID, k: 1 + 0.012 * slow, light: lit, over: (c) => {
      const drawn = path.slice(0, -1); // the line stays when the hand goes
      const done = drawn.filter(([time]) => time < t).map(([, px, py]) => [px + 60, py + 20]);
      if (done.length) trail(c, t < drawn.at(-1)[0] ? [...done, [x + 60, y + 20]] : done, { w: 13, smooth: false });
      const size = 2.3;
      const press = 0.04 * all.reduce((sum, stop) => sum + ring(t - stop.at + 0.1, 5, 9), 0);
      const [hx, hy, turn] = [x + 215, y + 165, -2.52];
      handShade(c, hx + 40, hy + 78, size * (1 + press), { pose: 'hook', angle: turn, arm: 900, armR: [33, 74], alpha: 0.55 });
      handT(c, hx, hy, size * (1 - press), { who: SHELL.flame, pose: 'hook', angle: turn, arm: 900, armR: [33, 74], lamp: [x + 500, y - 900], light: { edge: 0.05 } });
    } });
  },
};

/** A spot of the grid in px of the picture */
const inPicture = (x, y, k = 1) => [GRID.x + k * (x * Math.cos(GRID.rot) - y * Math.sin(GRID.rot)), GRID.y + k * (x * Math.sin(GRID.rot) + y * Math.cos(GRID.rot))];
/** The cell in which a picture has to lie so that its circle [x, y, r] covers the lid at u, v (units of the tray) */
function cellOn([x, y, r], u, k = 1, turned = GRID.rot) {
  const w = (112.6 * 1.06 * k * W) / r;
  const [lx, ly] = inPicture(LID.x + u * 780 * 1.06, LID.y, k);
  const [dx, dy] = [((W / 2 - x) * w) / W, ((H / 2 - y) * w) / W];
  return { x: lx + dx * Math.cos(turned) - dy * Math.sin(turned), y: ly + dx * Math.sin(turned) + dy * Math.cos(turned), w, rot: turned };
}
/** Path of the tray with the lids; open 1 = so wide that the whole cell shows, 0 = only the tray itself */
const trayWindow = (cell, open, k = 1) => (c) => {
  const [tx, ty] = inPicture(LID.x, LID.y, k);
  const [w, h] = [mix((LID.w - 30) * k, cell.w * 1.3, open), mix((LID.h - 30) * k, cell.w * 0.9, open)];
  c.save();
  c.translate(mix(tx, cell.x, open), mix(ty, cell.y, open));
  c.rotate(GRID.rot);
  c.rect(-w / 2, -h / 2, w, h);
  c.restore();
};
/** H.03 to H.04: the pan on the stove becomes the round lid in a drawer, everything else moves in round it */
export const panToLid = { k: 'fn', lead: 0.62, dur: 1.15, fn(ctx, u, before, after) {
  const v = s2(u);
  const cell = cellOn([1130, 520, 318], 0.06);
  nested(ctx, v, { cell, outer: (c) => {
    after(c);
    if (v > 0.55) through1(c, cell, before, (q) => q.arc(...inPicture(LID.x + 0.06 * 780 * 1.06, LID.y), 119, 0, 7), 1 - lin(0.8, 0.97, v));
  }, inner: before, window: trayWindow(cell, 1 - s2(lin(0.05, 0.6, v))), show: 1 - lin(0.55, 0.78, v) });
} };
/** Only one round piece of the small picture */
function through1(c, { x, y, w, rot }, draw, path, show) {
  if (show <= 0) return;
  c.save();
  c.beginPath();
  path(c);
  c.clip();
  c.globalAlpha *= show;
  scaled(c, x, y, w / W, (q) => { q.translate(-W / 2, -H / 2); draw(q); }, rot);
  c.restore();
}

// ── H.05: your evenings ──
const DAY = [1180, 640, 560];
const CHORES = [
  // what covers the evening: draw(ctx, lamp), x, y, order in which the hand reaches it
  [820, 640, 0.9, (c, l) => { slab(c, even([[-190, -70], [-60, -120], [40, -84], [180, -110], [230, 10], [120, 60], [150, 130], [-20, 110], [-150, 140], [-230, 40]], 90), SHIRT, l, { wrap: 0.5 }); for (const [a, b] of [[[-120, -60], [-40, 90]], [[30, -60], [70, 80]], [[150, -70], [120, 20]]]) form(c, even([a, [mix(a[0], b[0], 0.5) + 16, mix(a[1], b[1], 0.5)], b, [mix(a[0], b[0], 0.5) - 8, mix(a[1], b[1], 0.5)]], 30), rgba(SHIRT.dark, 0.75)); }],
  [1040, 560, 0.25, (c, l) => { for (let i = 0; i < 4; i++) disc(c, -5 * i, -13 * i, 168 - 3 * i, CHINA, l, { edge: 0.03 }); disc(c, -15, -39, 112, CHINA, [-l[0], -l[1]], { edge: 0.02, shade: 0.6 }); form(c, oval([-30, -20], 46, 26, 0.4), '#b9773c', orb(-20, -30, 40, '#ffd994', 0.6)); }],
  [770, 420, 0.8, (c, l) => { for (let i = 0; i < 3; i++) disc(c, 4 * i, -14 * i, 128 - 3 * i, LAC, l, { edge: 0.03 }); form(c, oval([8, -28], 100), LAC.dark, orb(-20, 10, 120, LAC.ground, 0.8)); rod(c, [-30, -50], [170, -130], 11, 8, GOLD, l); }],
  [980, 330, 0.4, (c, l) => { disc(c, 0, 0, 140, matter('#2a3170', '#7d8ad2', '#0f1440', '#ffd9a0'), l); form(c, oval([0, 0], 122), '#10164a', orb(-30, 40, 130, '#3a448e', 0.8)); rod(c, [126, 26], [330, 84], 20, 17, matter('#2a3170', '#7d8ad2', '#0f1440', '#ffd9a0'), l); }],
  [690, 560, 1, (c, l) => { cupTop(c, 0, 0, 78, { angle: 2.4, lamp: l, coffee: 0.8 }); }],
  [890, 500, 0.65, (c, l) => { slab(c, even([[-120, -36, 1], [60, -46, 1], [96, -20], [150, 60], [118, 96], [60, 70], [26, 20], [-120, 30, 1]], 80), SOCK, l); for (const x of [-108, -90, -72]) form(c, plank(x, -36, 7, 68), rgba('#fff0c8', 0.75)); }],
  [1130, 420, 0.1, (c, l) => { cupTop(c, 0, 0, 84, { angle: 0.3, lamp: l, coffee: 0.8 }); }],
];
const SHIRT = matter('#7468b4', '#cfc4ff', '#352e74', '#f2edff');
const SOCK = matter('#d9713a', '#ffcf94', '#6a3040', '#fff0d0');
const LAC = matter('#4a5aa8', '#aebcf4', '#1f2a68', '#eef2ff');
const WEEK = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const ROW = { x: 264, step: 232, y: 604, r: 205 }; // seven evenings side by side, tips up
const evenings = {
  id: 'H.05',
  draw(ctx, t, s, { wide = false } = {}) {
    const lamp = [2300, -500];
    const [back, every, evening, lose, chores] = [s.w('back'), s.w('every'), s.w('evening'), s.w('lose'), s.w('chores')];
    const under = (c) => backdrop(c, 'evening cloth', around(1500, 260, 2100, 1500, 0.8), [[0, '#0a0f38'], [0.4, '#1b2064'], [0.75, '#3a3387'], [1, '#6a549e']]);
    if (wide) for (const [i, k] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]]) { // the cloth goes on outside the frame, H.04 looks at it from further away: the same piece mirrored on every side
      ctx.save();
      ctx.translate(i ? W / 2 + i * (W + 178) : 0, k ? H / 2 + k * (H + 178) : 0);
      ctx.scale(i ? -1 : 1, k ? -1 : 1);
      ctx.translate(i ? -W / 2 : 0, k ? -H / 2 : 0);
      under(ctx);
      ctx.restore();
    }
    under(ctx);
    for (const [x, w] of [[-60, 60], [30, 16], [470, 16], [500, 60], [586, 16]]) form(ctx, [[x - 90, -1320], [x + w - 90, -1320], [x + w + 180, 2400], [x + 180, 2400]], rgba('#a99bd8', 0.2));
    dayPlate(ctx, ...DAY.slice(0, 2), DAY[2], { slice: null, lamp, words: false });
    // the evening itself, golden under all of it
    const glow = lin(back + 0.05, back + 0.4, t);
    const tipOf = [DAY[0], DAY[1]];
    halo(ctx, 940, 460, 430, P.g2, 0.5 * glow * (1 - 0.6 * lin(evening, lose, t)), { grain: 0.4 });
    eveningSlice(ctx, ...tipOf, DAY[2] * 0.76, { lamp, lifted: 0.3 * glow });
    // seven of them, one after the other
    WEEK.forEach((day, i) => {
      const u = lin(every + 0.1 * i, every + 0.1 * i + 0.5, t);
      if (u <= 0) return;
      const go = s2(u);
      const [x, y] = [mix(tipOf[0], ROW.x + i * ROW.step, go), mix(tipOf[1], ROW.y, go) - 130 * Math.sin(Math.PI * go) + 5 * Math.sin(t * 2.3 + i)];
      const r = mix(DAY[2] * 0.76, ROW.r, go);
      const angle = mix(0, -2.2253, go);
      form(ctx, put(wedgeOf(r * 1.03), [x - 14 - 26 * Math.sin(Math.PI * go), y + 24 + 60 * Math.sin(Math.PI * go)], angle), rgba('#080b30', 0.6));
      eveningSlice(ctx, x, y, r, { angle, lamp, words: false });
      label(ctx, day, x, y + r * 0.76, { size: 66, color: '#3a1f2c', align: 'center', a: lin(0.75, 1, u), sp: 1 });
    });
    // the mountain goes, pushed by his hand
    const push = s2(lin(back - 0.22, back + 0.34, t));
    const away = lin(back + 0.36, back + 0.95, t);
    CHORES.forEach(([x, y, late, draw], i) => {
      const go = clamp((push - 0.3 * (1 - late)) / 0.7);
      const jolt = 5 * ring(t - chores - 0.03 * i, 5, 6);
      const [px, py] = [mix(x, 70 + (x - 860) * 0.42, go), mix(y, 190 + (y - 480) * 0.6, go) + jolt];
      scaled(ctx, px, py, 1, (c) => draw(c, [lamp[0] - px, lamp[1] - py]), 0.02 * Math.sin(t * 2 + i) + go * (0.7 * Math.sin(i * 2.7)));
    });
    const [hx, hy] = [mix(2760, 760, push) + 1900 * s2(away), mix(560, 330, push) - 60 * away];
    if (hx < 2500) {
      const size = 2.5;
      handShade(ctx, hx + 30, hy + 90, size, { pose: 'flat', angle: Math.PI + 0.12, arm: 900, armR: [33, 74], alpha: 0.5 });
      handT(ctx, hx, hy, size, { who: SHELL.flame, pose: 'flat', angle: Math.PI + 0.12, arm: 900, armR: [33, 74], lamp, light: { edge: 0.05 } });
    }
    // your hand is already there
    const reach = s2(lin(evening + 0.1, lose, t));
    if (reach > 0) handT(ctx, 1076 + 40 * (1 - reach), 1390 - 205 * reach + 7 * Math.sin(t * 2.1), 1.75, { who: YOURS, pose: 'open', angle: -Math.PI / 2 - 0.12, lamp, arm: 260, armR: [33, 52] });
  },
};
const wedgeOf = (r) => [[0, 0], ...Array.from({ length: 21 }, (_, i) => [r * Math.cos(Math.PI + (i / 20) * 1.309), r * Math.sin(Math.PI + (i / 20) * 1.309)])];
/** H.04 to H.05: the bright lid is the plate of your day */
const lidToDay = (next) => settled({ k: 'fn', lead: 0.54, dur: 1.04, fn(ctx, u, before, after, t, s) {
  const v = 1 - s2(u);
  const k = 1 + 0.012 * (t - s.r('H.04'));
  const cell = cellOn(DAY, -0.31, k, 0);
  nested(ctx, v, { cell, outer: before, inner: (c) => evenings.draw(c, t, next.s, { wide: true }), window: trayWindow(cell, s2(lin(0.05, 0.6, 1 - v)), k), show: lin(0.02, 0.4, 1 - v) });
} });
drawers.out = lidToDay;

// ── H.06: the lunch box goes ──
const LAMP6 = [700, 168];
const DOOR = [1290, 236, 1712, 838]; // left, top, right, floor of the opening
const TABLE6 = [292, 652, 1032]; // left, top, right
/** The kitchen from the side: lamp over the table, door to the night. lit = with the lamp, otherwise only the moon through the door */
const room = (lit) => art(`evening room ${lit}`, W + 180, H + 180, (c) => {
  c.translate(90, 90);
  const lamp = lit ? [LAMP6[0], LAMP6[1] + 60] : [1560, 420];
  const wall = lit ? [[0, '#0a0f3a'], [0.35, '#1a1c5c'], [0.7, '#4a2f6e'], [1, '#a5613f']] : [[0, '#050822'], [0.5, '#080d33'], [1, '#101a56']];
  c.drawImage(plate(W + 180, 930, lit ? (x, y) => clamp(1.05 - Math.hypot((x - 790) / 900, (y - 420) / 640)) : (x, y) => clamp(1 - Math.hypot((x - 1590) / 700, (y - 640) / 900)), wall, { grain: 0.24 }), -90, -90);
  // tiles up to the height of the table
  const tile = lit ? '#1a1650' : '#070b2b';
  for (let x = -60; x < 1240; x += 74) form(c, plank(x, 430, 2.6, 410), rgba(tile, 0.55));
  for (let y = 430; y < 830; y += 74) form(c, plank(-90, y, 1330, 2.6), rgba(tile, 0.55));
  // shelf with cups and bowls
  const board = lit ? matter('#6a4367', '#ffc987', '#281d50', '#ffe9bd') : matter('#141d58', '#4a63c4', '#070b2c', '#8ea4ee');
  for (const [x, y, r, light] of [[1066, 262, 34, CHINA], [1132, 262, 28, LAC], [1194, 262, 36, GOLD]]) part(c, even([[x - r, y - r * 1.5, 1], [x + r, y - r * 1.5, 1], [x + r * 0.86, y - 4], [x + r * 0.6, y, 1], [x - r * 0.6, y, 1], [x - r * 0.86, y - 4]], 50), lit ? light : NIGHTLY, lamp);
  part(c, plank(1010, 262, 236, 16, 3), board, lamp);
  // the fridge at the left edge, a towel on its handle
  const white = lit ? matter('#5a4a86', '#ffcf94', '#1d1950', '#ffe9bd') : matter('#16205f', '#5f7ee6', '#080d33', '#a9bdf5');
  part(c, plank(-90, 214, 250, 616, 16), white, lit ? lamp : [1560, 420], { edge: 0.02, wrap: 0.5 });
  form(c, plank(-90, 420, 250, 5), lit ? '#191550' : '#060a28');
  for (const [y, h] of [[330, 70], [446, 150]]) part(c, plank(126, y, 9, h, 4), lit ? GOLD : NIGHTLY, lamp);
  // floor
  form(c, plank(-90, 836, 2100, 340), lit ? '#1a1850' : '#070b2c', lit ? orb(700, 900, 980, '#8a5046', 0.9, 1.3) : orb(1480, 860, 620, '#26409a', 0.8, 1.2));
  form(c, plank(-90, 822, 1330, 16), lit ? '#2a2163' : '#0b1140');
  // the night behind the door, its light on the floor
  const [left, top, right, floor] = DOOR;
  nightView(c, left, top, right - left, floor - top, { moon: [0.6, 0.24, 0.12] });
  form(c, [[left, floor], [right, floor], [right - 330, 1180], [left - 520, 1180]], null, sh(1500, floor, 1200, 1180, '#5f7ee6', lit ? 0.35 : 0.75, 1.4));
  const jamb = lit ? matter('#4a3570', '#ffb978', '#1b1748', '#ffe0b0') : JAMB;
  part(c, plank(left - 34, top - 6, 36, floor - top + 8, 2), jamb, lit ? lamp : [1500, 500], { edge: 0.2 });
  part(c, plank(right - 2, top - 6, 36, floor - top + 8, 2), jamb, lit ? lamp : [1500, 500], { edge: 0.2 });
  part(c, plank(...LINTEL, 3), jamb, lit ? lamp : [1500, 500], { edge: 0.18 });
}, 1);
const LINTEL = [DOOR[0] - 60, DOOR[1] - 44, DOOR[2] - DOOR[0] + 120, 42];
const JAMB = matter('#1a2568', '#7f97ea', '#0a1038', '#dfe6ff');
const NIGHTLY = matter('#141d58', '#4a63c4', '#070b2c', '#8ea4ee');
const TABLEWOOD = matter('#8a5550', '#ffd196', '#2f2050', '#fff0c8');
const slip = (c, lamp) => { // the pay slip hangs out of the lid
  part(c, [[-30, -58, 1], [34, -58, 1], [35, -21, 1], [-28, -19, 1]], matter('#f3ead6', '#ffffff', '#a99cc6', '#ffffff'), lamp, { edge: 0, wrap: 0.3 });
  label(c, 'PAYCHECK', 3, -40, { size: 14.6, color: P.ink, align: 'center', sp: 0.2 });
  for (const [y, w] of [[-34, 44], [-29, 30]]) form(c, plank(-20, y, w, 1.7), rgba('#3a3a78', 0.7));
};
const paycheck = {
  id: 'H.06',
  draw(ctx, t, s) {
    const kitchen = s.w('kitchen');
    const on = at(t, s.a + 0.1, 0.4, s2) * (1 - lin(kitchen + 0.12, kitchen + 0.24, t));
    through(ctx, view6(t, s), (c) => drawRoom(c, t, s, on));
  },
};
/** The look goes with him from the table to the door */
const view6 = (t, s) => {
  const go = s2(lin(s.w('take') + 0.1, s.w('kitchen') + 0.35, t));
  return { x: mix(772, 1112, go), y: mix(566, 552, go), s: mix(1.24, 1.15, go) - 0.012 * (t - s.a) };
};
function drawRoom(ctx, t, s, on) {
    const [take, that] = [s.w('take'), s.w('that')];
    const lamp = [LAMP6[0], LAMP6[1] + 30];
    const tone = Math.round(on * 4) / 4; // four steps: every new colour needs its own grain
    const who = shellBetween(SHELL.moon, SHELL.flame, tone);
    ctx.drawImage(room(false), -90, -90);
    if (on > 0) { ctx.save(); ctx.globalAlpha *= on; ctx.drawImage(room(true), -90, -90); ctx.restore(); }
    // he walks through without stopping, one speed from the left edge to the night outside
    const speed = 610;
    const x = 652 + speed * (t - take);
    const h = 590;
    const outside = lin(1180, 1440, x);
    const [rx, ry] = [x, mix(882, 846, outside)];
    const tall = h * (1 - 0.1 * outside);
    const ph = x / (0.56 * h);
    const grab = s2(lin(take - 0.34, take, t));
    const boxAt = [742, TABLE6[1] + 2];
    // you stand behind your table
    const watch = glide(t, [[take - 0.5, -0.5], [take + 0.5, 0.5], [that, 1]]);
    personF(ctx, 470, 846, 560, { ...CAST.you, t, arms: 'down', turn: watch * 0.8, lean: 3 * watch, front: on, l: 0.2 * on, r: 0.5 + 0.5 * on });
    // cone of light, table, lamp
    if (on > 0) form(ctx, coneOf(860), null, sh(LAMP6[0], LAMP6[1] - 40, LAMP6[0], 900, '#ffc46a', 0.62 * on, 1.3));
    const wood = between(NIGHTLY, TABLEWOOD, tone);
    for (const lx of [TABLE6[0] + 44, TABLE6[2] - 66]) part(ctx, plank(lx, TABLE6[1] + 10, 22, 214, 2), wood, on > 0.5 ? lamp : [1560, 500], { s: 0.6 });
    part(ctx, plank(TABLE6[0], TABLE6[1], TABLE6[2] - TABLE6[0], 26, 4), wood, on > 0.5 ? lamp : [1560, 500], { edge: 0.3 });
    if (on > 0) halo(ctx, 690, TABLE6[1] + 4, 330, P.g1, 0.8 * on, { flat: 0.09, grain: 0.4 });
    // the robot takes the box in passing
    const body = (c) => {
      const swing = 0.05 * Math.sin(t * 9) * lin(take, take + 0.3, t);
      const wide = 172;
      const grip = 0.95 * wide; // the handle over the foot of the box
      const carry = [74, -436]; // it hangs from his long arm, well over the floor
      const near = grab <= 0 ? null : (() => {
        const reach = [((boxAt[0] - rx) / tall) * 1000, ((boxAt[1] - grip - ry) / tall) * 1000];
        const back = s2(lin(take, take + 0.45, t));
        const goal = t < take ? reach : [mix(reach[0], carry[0], back), mix(reach[1], carry[1], back)];
        return { to: [mix(40, goal[0], grab), mix(-430, goal[1], grab) - 150 * Math.sin(Math.PI * grab)], pose: t < take - 0.05 ? 'hover' : 'closed', bend: -1, angle: 1.3 };
      })();
      const spots = robotS(c, rx, ry, tall, { who, lamp: on > 0.5 ? lamp : [1560, 300], ph, amp: 1, eye: 1, near, look: 1, light: { edge: 0.05 } });
      const held = t >= take;
      const at6 = held ? [spots.hand[0] - grip * Math.sin(swing), spots.hand[1] + grip * Math.cos(swing)] : boxAt;
      const u = lin(take, take + 0.12, t);
      const [bx, by] = held ? [mix(boxAt[0], at6[0], u), mix(boxAt[1], at6[1], u)] : boxAt;
      lunchbox(c, bx, by, wide, { lamp: on > 0.5 ? [LAMP6[0], LAMP6[1]] : [1560, 300], angle: swing, shadow: held ? 0 : 0.5, light: on > 0.5 ? BOX.yours : between(BOX.yours, matter('#7a6a4a', '#cfd8ff', '#1a2050', '#ffffff'), 0.6) });
      scaled(c, bx, by, 2, (q) => slip(q, on > 0.5 ? [0, -300] : [300, -200]), swing + 0.03 * Math.sin(t * 7));
    };
    if (outside >= 1) { // outside he is behind the wall
      ctx.save();
      ctx.beginPath();
      ctx.rect(DOOR[0], DOOR[1], DOOR[2] - DOOR[0], DOOR[3] - DOOR[1] + 300);
      ctx.clip();
      body(ctx);
      ctx.restore();
    } else body(ctx);
    pendant(ctx, on);
    gloom(ctx, 'evening', (x, y) => clamp(1.25 - Math.hypot((x - 1500) / 760, (y - 560) / 800)), { colour: '#050822', strong: 0.72, a: 1 - on });
    ctx.drawImage(chair(), -70, 560);
}
/** Close to the lens, out of focus: the back of a chair */
const chair = () => soft('evening chair', 460, 640, (c) => {
  const dark = matter('#0a0f38', '#5a3a5e', '#050822', '#a5613f');
  for (const y of [60, 170, 280]) part(c, plank(40, y, 330, 56, 22), dark, [900, -300], { edge: 0.05 });
  for (const x of [34, 336]) part(c, plank(x, 20, 44, 620, 20), dark, [900, -300], { edge: 0.05 });
}, 10, 2);
const coneOf = (r) => [[...LAMP6], ...Array.from({ length: 17 }, (_, i) => [LAMP6[0] + r * Math.sin(-0.6545 + (i / 16) * 1.309), LAMP6[1] + r * Math.cos(-0.6545 + (i / 16) * 1.309)])];
function pendant(ctx, on) {
  const [x, y] = LAMP6;
  form(ctx, plank(x - 2.5, -90, 5, y + 40), '#060922');
  part(ctx, even([[x - 24, y - 52, 1], [x + 24, y - 52, 1], [x + 40, y - 26], [x + 104, y + 30, 1], [x - 104, y + 30, 1], [x - 40, y - 26]], 70), matter('#2a3170', '#8d9bea', '#0b1038', '#dfe6ff'), [x + 700, y - 300], { s: 0.7 });
  form(ctx, oval([x, y + 30], 104, 13), on > 0.02 ? mixHex('#141a50', '#fff3c4', on) : '#0b1038');
  if (on > 0) halo(ctx, x, y + 36, 220, P.g1, 0.8 * on, { flat: 0.6, grain: 0.3 });
}
/** H.05 to H.06: one evening flies up and is the light under the lamp */
const flying = () => art('evening wedge', 640, 480, (c) => eveningSlice(c, 320, 20, 400, { angle: -2.2253, lamp: [900, -700], words: false }), 1.6);
evenings.out = (next) => ({ k: 'fn', lead: 0.6, dur: 1.15, fn(ctx, u, before, after, t) {
  if (u < 0.5) before(ctx);
  if (u < 0.5) form(ctx, plank(-90, -90, 2100, 1260), rgba('#060a2b', s2(lin(0, 0.45, u))));
  if (u >= 0.4) { ctx.save(); ctx.globalAlpha *= lin(0.4, 0.62, u); after(ctx); ctx.restore(); }
  const go = s2(lin(0, 0.72, u));
  const view = view6(t, next.s);
  const goal = [W / 2 + (LAMP6[0] - view.x) * view.s, H / 2 + (LAMP6[1] - view.y) * view.s];
  const [x, y, r] = [mix(ROW.x + 2 * ROW.step, goal[0], go), mix(ROW.y, goal[1], go) - 60 * Math.sin(Math.PI * go), mix(ROW.r, 860 * view.s, go ** 1.4)];
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.06, u) * (1 - lin(0.62, 1, u));
  ctx.drawImage(flying(), x - 0.8 * r, y - 0.05 * r, 1.6 * r, 1.2 * r);
  ctx.restore();
  label(ctx, 'WED', x, y + r * 0.76, { size: (66 * r) / ROW.r, color: '#3a1f2c', align: 'center', a: lin(0, 0.05, u) * (1 - lin(0.05, 0.3, u)), sp: 1 });
} });

/** H.06 to H.07: in the dark only the lintel of the door is left. It grows longer and is the beam on the crane, and his hand comes down on it */
paycheck.out = (next) => settled({ k: 'fn', lead: 0.5, dur: 1.2, fn(ctx, u, before, after, t, s) {
  const view = view6(t, s);
  const go = s2(lin(0.08, 0.66, u));
  const placed = (box) => box.map((v, i) => (i % 2 ? H / 2 + (v - view.y) * view.s : W / 2 + (v - view.x) * view.s));
  const from = placed([LINTEL[0], LINTEL[1], LINTEL[0] + LINTEL[2], LINTEL[1] + LINTEL[3]]);
  const [x0, y0, x1, y1] = [-110, BEAM[0], W + 110, BEAM[0] + 20].map((v, i) => mix(from[i], v, go));
  // the building site stands behind the open door, its beam in line with the lintel, and the opening grows until it is the whole picture
  const door = placed(DOOR);
  if (go < 1) {
    before(ctx);
    form(ctx, plank(from[0], from[1], from[2] - from[0], from[3] - from[1]), '#070b2b'); // where the lintel was
  }
  const wide = s2(lin(0.14, 0.66, u));
  ctx.save();
  if (wide < 1) {
    const [left, top, right, foot] = [-100, -100, W + 100, H + 100].map((v, i) => mix(door[i], v, wide));
    ctx.beginPath();
    ctx.rect(left, top, right - left, foot - top);
    ctx.clip();
    form(ctx, plank(left, foot - 500, right - left, 520), rgba('#0b0f38', s2(lin(0, 0.2, u)))); // below the site, while it still hangs higher
  }
  ctx.globalAlpha *= s2(lin(0, 0.2, u));
  ctx.translate(0, y0 - BEAM[0]);
  worlds(ctx, t, next.s);
  ctx.restore();
  part(ctx, plank(x0, y0, x1 - x0, y1 - y0, 3), between(JAMB, steel, go), [mix(1300, 330, go), mix(560, 300, go)], { edge: 0.19 });
  const [hx, hy, lamp] = handNow(t, next.s);
  const land = lin(0.4, 0.86, u);
  if (land > 0) trades.hand(ctx, hx, hy - 980 * (1 - xo(land)), lamp, { shade: s2(lin(0.5, 1, land)) });
} }, { first: 0.07 });

export default [drawers, evenings, paycheck];
