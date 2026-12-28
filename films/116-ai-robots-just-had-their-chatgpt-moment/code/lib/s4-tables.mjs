// 4.14 to 4.22, the second clue: the popcorn opens like a flower and shows the table of the chatbots, a page of paper for every eight seconds. The table of the robots comes next to it, and on one common scale the two ends lie side by side.
import { at, bk, clamp, even, form, halo, limb, lin, memo, mix, osc, P, personS, plate, q4, ring, s2, scaled, sh, spline, stage, type, W, widthOf, xo, zoomTo } from '../../../../bausatz/index.mjs';
import { capsule, cloth, cutlery, dish, GOLD, label, matter, mindDisc, other, oval, page, part, PITCH, places, plank, SHELL, tableOn, tomato } from './signs.mjs';
import { dim, flight, ghost, moon, pool, puff, sourceWithSign, stars, WOOD } from './s4.mjs';
import { fromAbove, PIT } from './s4-brain.mjs';
import { braces, carried, COOL, foldedShirt, kitchenBehind, lens, pendant, standingPage, TABLE_HIGH, turningHand, waiter, WARM, writer } from './s4-work.mjs';

// ── the two tables run out into the night ──
const NIGHT = { x: 0, h: 1.5, d: 1.6, yh: 372, f: 1240 };
const FAR_LAMP = [0.4, 3.4, 9];
const APART = 0.565; // metres from the middle between the tables to the middle of each
const PAGE = { w: 0.36, h: 0.46 };
const PLATE = 0.205; // radius
const INK = '#1d3478';
const sky = () => memo('table sky', () => plate(W + 200, 700, (x, y) => 0.1 + 0.5 * (y / 560) ** 2 + 0.55 * Math.exp(-((Math.hypot((x - 1060) / 700, (y - 420) / 330)) ** 1.6)), [[0, '#050822'], [0.4, '#111c5e'], [0.75, '#2c42a0'], [1, '#6f86dc']], { grain: 0.24 }));
const hills = () => memo('table hills', () => [
  spline([[-160, 380], [180, 318], [520, 366], [900, 330], [1300, 372], [1650, 312], [2080, 376]], 90),
  spline([[-160, 392], [300, 372], [760, 390], [1200, 366], [1700, 392], [2080, 370]], 90),
].map((line) => [...line, [2080, 1300], [-160, 1300]]));
const nightStage = (t, lift) => stage({ ...NIGHT, x: osc(t, 0.02, 1), h: NIGHT.h + lift });
/** The table with the pages: it makes room when the other one comes */
const paperTable = (S, together) => tableOn(S, { at: [mix(0, -APART, s2(lin(0, 0.7, together))), -1.2], angle: Math.PI / 2, length: 24, width: 0.96, lamp: FAR_LAMP });
/** together 0..1 = the robots' table has arrived beside the other one · up 0..1 = the moon has risen */
function nightTables(ctx, t, { together = 0, up = 0, lift = 0 } = {}) {
  const S = nightStage(t, lift);
  ctx.drawImage(sky(), -100, -160);
  stars(ctx, t, { below: 400 });
  const spot = MOONRISE(up);
  moon(ctx, ...spot, { glow: 0.4 + 0.6 * up });
  hills().forEach((hill, i) => form(ctx, hill, ['#101a58', '#0b1346'][i], sh(960, 330, 960, 470, '#4a62c4', 0.5 * (0.4 + up))));
  form(ctx, plank(-120, 384, W + 240, 900), '#0a1040', sh(960, 380, 960, 800, '#27398c', 0.55 + 0.3 * up));
  const paper = paperTable(S, together);
  cloth(ctx, paper, { light: COOL.cloth, sway: t, legs: '#0a1040' });
  places(paper, 4, (i, u) => page(ctx, paper, u, 0, { ...PAGE, angle: -Math.PI / 2, light: COOL.paper, ink: INK }), { first: 1.3 });
  halfPage(ctx, paper, 1.3 + 4 * PITCH, { angle: -Math.PI / 2 });
  if (together > 0) {
    const plates = tableOn(S, { at: [mix(3.4, APART, xo(together)), -1.2], angle: Math.PI / 2, length: 24, width: 0.96, lamp: FAR_LAMP });
    cloth(ctx, plates, { light: WARM.cloth, sway: t + 2, legs: '#0a1040' });
    places(plates, 5, (i, u) => {
      cutlery(ctx, plates, 'fork', u - 0.02, 0.27, { angle: -Math.PI / 2, light: WARM.steel });
      cutlery(ctx, plates, 'knife', u - 0.02, -0.27, { angle: -Math.PI / 2, light: WARM.steel });
      dish(ctx, plates, u, 0, { r: PLATE, light: WARM.china });
    }, { first: 1.3 });
  }
  return paper;
}
const MOONRISE = (up) => [1180, mix(520, 196, up), 118];
/** The first half of a page: the last four of thirty-six seconds. angle as in page(): 0 = the table is seen across, −Math.PI / 2 = along */
function halfPage(ctx, T, u, options = {}) {
  ctx.save();
  ctx.beginPath();
  const half = PAGE.w; // generous across, exact along
  [[u - 0.4, -half], [u, -half], [u, half], [u - 0.4, half]].forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](...T.spot(a, b, 0.004)));
  ctx.clip();
  page(ctx, T, u, 0, { ...PAGE, light: COOL.paper, ink: INK, ...options });
  ctx.restore();
}

// ── 4.14: it opens like a flower ──
const BLOOM_LAMP = [500, -700];
const PETAL = matter('#b3a9d8', '#fff8ea', '#4b4794', '#ffffff');
/** Eight petals of three puffs each, in units of 100 = the whole popcorn: [x, y, r] of the large puff, the way it opens */
const PETALS = [[-20, -22, 25, -2.45], [9, -30, 20, -1.62], [32, -15, 22, -0.62], [-37, 6, 17, 2.95], [38, 13, 17, 0.3], [-20, 13, 24, 2.1], [21, 16, 25, 0.92], [1, -8, 23, -1.1]];
/** The popcorn that fills the picture. open 0 = closed, 1 = its petals lie round the edge of the picture */
function bloom(ctx, open, w = 2500, [x, y] = [960, 560]) {
  PETALS.forEach(([px, py, r, way], i) => {
    const own = s2(lin(0.05 * ((i * 3) % 8), 0.62 + 0.05 * ((i * 3) % 8), open));
    const goal = [960 + Math.cos(way) * 1270, 560 + Math.sin(way) * 850];
    const size = (w / 100) * mix(1, 0.62, own);
    const [cx, cy] = [mix(x + (px * w) / 100, goal[0], own), mix(y + (py * w) / 100, goal[1], own)];
    if (own > 0.02) part(ctx, oval([cx - Math.cos(way) * r * size * 0.7, cy - Math.sin(way) * r * size * 0.7], r * size * 0.4, r * size * 0.22, way, 60), GOLD, BLOOM_LAMP, { edge: 0.12 }); // the husk they were held by
    [[2.2, 0.62, 0.62], [-2.1, 0.6, 0.58], [0, 0, 1], [0.7 + i, 0.55, 0.5]].forEach(([turn, away, share], k) => {
      const at0 = [cx + Math.cos(way + turn) * r * size * away, cy + Math.sin(way + turn) * r * size * away];
      const long = r * size * share;
      const round = Array.from({ length: 72 }, (_, n) => {
        const a = (n / 72) * 2 * Math.PI;
        const own0 = long * (1 + 0.028 * Math.sin(3 * a + i + k) + 0.014 * Math.sin(5 * a + 2 * i));
        return [at0[0] + own0 * Math.cos(a), at0[1] + own0 * 0.96 * Math.sin(a)];
      });
      puff(ctx, round, PETAL, BLOOM_LAMP);
    });
  });
}
const clueLift = (t, s) => 0.12 * at(t, s.a, 3.6, s2);
function secondClue(ctx, t, s) {
  const paper = nightTables(ctx, t, { lift: clueLift(t, s) });
  const [cx, cy] = paper.spot(1.62, -0.33);
  const tick = 5 * bk(lin(s.w('clock') - 0.15, s.w('clock') + 0.12, t)) + 5 * bk(lin(s.w('clock') + 0.4, s.w('clock') + 0.66, t));
  tomato(ctx, cx, cy, 0.34 * paper.k(1.62), { turn: 20 - tick, lamp: [900, 100] });
  bloom(ctx, lin(s.a + 0.35, s.a + 1.95, t));
}
/** The rings in the sand swell up and are the folds of the second popcorn */
const ringsToBloom = () => ({
  k: 'fn', lead: 0.55, dur: 0.95,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    fromAbove(ctx, t, s);
    const w = Math.exp(mix(Math.log(44), Math.log(2500), s2(u)));
    ghost(ctx, lin(0, 0.08, u), (c) => bloom(c, 0, w, [mix(PIT[0], 960, u), mix(PIT[1], 560, u)]));
    return undefined;
  },
});

// ── 4.15: a person does the task, then the disc does it alone ──
const DESK_Y = 792;
const SCREEN_LAMP = [1010, 470];
const study = () => memo('study wall', () => plate(W + 200, 1280, (x, y) => 0.12 + 0.8 * Math.exp(-((Math.hypot((x - 1000) / 760, (y - 540) / 470)) ** 1.7)), [[0, '#080a2a'], [0.4, '#141f5e'], [0.75, '#2a4a8e'], [1, '#5a93b8']], { grain: 0.26 }));
const PINNED = [[1318, 92], [1650, 92]];
const HUNG = 1.16; // size of the pages on the line
const SHEET = { w: 236, h: 316 };
const LINES = [[0, 0.74], [22, 0.5], [40, 0.6], [40, 0.42], [22, 0.66], [40, 0.36], [22, 0.56], [0, 0.3]]; // indent in units, length as a share of the page
/** A finished page from the front. x, y = middle of its upper edge */
function sheet(ctx, x, y, { written = 1, size = 1, angle = 0, lamp = SCREEN_LAMP } = {}) {
  scaled(ctx, x, y, size, (c) => {
    const { w, h } = SHEET;
    form(c, plank(-w / 2 + 14, 18, w, h, 4), 'rgba(4,6,30,.45)');
    part(c, plank(-w / 2, 0, w, h, 4), matter('#e6dfe0', '#ffffff', '#9a93c4', '#ffffff'), [lamp[0] - x, lamp[1] - y], { edge: 0.02, wrap: 0.6, dark: 0.3 });
    LINES.forEach(([indent, long], i) => {
      const share = clamp(written * 8 - i);
      if (share > 0) form(c, plank(-w * 0.38 + indent, 42 + i * 32, w * long * share, 11, 5), i % 3 ? '#33408c' : '#1d8fae');
    });
  }, angle);
}
/** The look moves slowly towards the pages: size, and the point that stays where it is */
const nearing = (t, s) => 1 + 0.085 * lin(s.a - 0.6, s.b + 0.6, t);
const STAYS = [1330, 400];
function sameTask(ctx, t, s) {
  const k = nearing(t, s);
  scaled(ctx, STAYS[0] * (1 - k), STAYS[1] * (1 - k), k, (c) => atTheDesk(c, t, s));
}
function atTheDesk(ctx, t, s) {
  ctx.drawImage(study(), -100, -100);
  const [done, swap, alone] = [s.w('person'), s.w('whether') - 0.1, s.w('alone')];
  const leave = s2(lin(swap, swap + 0.8, t));
  const solved = [lin(s.a + 0.55, done + 0.15, t), lin(swap + 0.75, alone + 0.05, t)]; // the same task twice, line by line
  const work = solved[t < swap ? 0 : 1];
  halo(ctx, 900, 480, 620, P.c1, 0.42, { grain: 0.4 });
  // the line the pages hang on, both are there from the beginning
  form(ctx, limb(spline([[1080, 66], [1480, 90], [2040, 56]], 20), [3, 3], 30), '#8fa0e6');
  PINNED.forEach(([x, y], i) => {
    const end = [done, alone][i];
    const angle = 0.007 * Math.sin(t * 1.7 + i * 2) + 0.035 * ring(t - end, 1.3, 2.4);
    if (solved[i] > 0) halo(ctx, x, y + 190, 330, i ? P.c1 : P.g1, 0.32 * lin(0, 0.05, solved[i]), { grain: 0.4 });
    sheet(ctx, x, y, { written: solved[i], size: HUNG, angle, });
    for (const side of [-1, 1]) part(ctx, plank(x + side * 88 - 7, y - 20, 14, 42, 4), WOOD.warm, SCREEN_LAMP);
    type(ctx, ['A PERSON', 'ALONE'][i], x, y + SHEET.h * HUNG + 80, { size: 74, align: 'center', color: i ? P.c0 : P.cream, a: at(t, end - 0.05, 0.3, s2) });
    LINES.forEach(([indent, long], k) => { // every line runs over from the screen
      const u = lin(k - 0.85, k + 0.05, solved[i] * 8);
      if (solved[i] <= 0 || u <= 0 || u >= 1) return;
      const goal = [x + (indent - SHEET.w * 0.38 + 24) * HUNG, y + (48 + k * 32) * HUNG];
      const wide = mix(26, 60, u) * lin(0, 0.15, u) * (1 - lin(0.85, 1, u));
      form(ctx, plank(mix(1040, goal[0], s2(u)) - wide / 2, mix(520, goal[1], s2(u)) - 70 * Math.sin(Math.PI * u) - 5, wide, 11, 5), k % 3 ? '#cdd6ff' : P.c0);
    });
  });
  // the desk
  pool(ctx, 900, 1010, 1300, 60, 0.5);
  part(ctx, plank(300, DESK_Y, 1700, 34, 5), WOOD.warm, SCREEN_LAMP, { edge: 0.05, deep: 300 });
  form(ctx, plank(300, DESK_Y + 34, 1700, 300), '#1d1a4c', sh(1000, DESK_Y + 30, 1000, DESK_Y + 180, '#51406e', 0.7));
  // the computer from the side: its light falls on whoever sits there
  form(ctx, [[1020, 420], [1020, 740], [500, 900], [420, 300]], null, sh(1020, 560, 520, 560, '#8fd8ee', 0.42));
  part(ctx, plank(1046, 690, 40, 104, 4), SHELL.moon.joint, SCREEN_LAMP);
  part(ctx, plank(980, 776, 170, 18, 6), SHELL.moon.joint, SCREEN_LAMP);
  part(ctx, even([[1020, 400, 1], [1058, 392, 1], [1100, 460], [1100, 660], [1058, 724, 1], [1020, 716, 1]], 60, 0.4), matter('#8f96c8', '#e8ecff', '#2c3272', '#ffffff'), [600, 200], { edge: 0.08 });
  form(ctx, plank(1012, 408, 12, 302, 4), P.c0);
  part(ctx, plank(760, 778, 190, 15, 5), SHELL.moon.shell, SCREEN_LAMP, { edge: 0.2 });
  // the clock measures both of them
  const turn = 34 * (1 - work);
  tomato(ctx, 1400, DESK_Y + 2, 230, { turn: turn + 0.6 * Math.max(0, Math.sin(t * 9)) * (work > 0 && work < 1 ? 1 : 0), lamp: SCREEN_LAMP });
  // the person on a chair with wheels
  const x = 640 - 560 * leave;
  ctx.save();
  ctx.translate(x - 640, 0);
  for (const wheel of [540, 700]) part(ctx, oval([wheel, 1066], 20), SHELL.moon.joint, SCREEN_LAMP);
  part(ctx, plank(516, 1020, 210, 26, 8), SHELL.moon.joint, SCREEN_LAMP);
  part(ctx, capsule([612, 1030], [612, 900], 13), SHELL.moon.joint, SCREEN_LAMP);
  part(ctx, plank(500, 872, 230, 34, 14), matter('#5c4a9a', '#a9d8ee', '#241d58', '#dff6ff'), SCREEN_LAMP);
  part(ctx, capsule([508, 880], [476, 610], 20, 24), matter('#5c4a9a', '#a9d8ee', '#241d58', '#dff6ff'), SCREEN_LAMP, { edge: 0.1 });
  ctx.restore();
  const typing = work > 0 && work < 1 && t < swap ? 1 : 0;
  personS(ctx, x - 10, 1080, 790, { ...other(3), t: t + typing * 0.4 * Math.sin(t * 13), sit: 1, arms: leave > 0.02 ? 'down' : 'desk', turn: 1 - 0.35 * leave, nod: -0.1 - 0.02 * Math.sin(t * 13) * typing, bow: 0.05, l: 0.1, r: 1, front: 0.7 });
  // the disc takes the seat
  const come = s2(lin(swap + 0.1, swap + 0.8, t));
  if (come > 0) {
    const [dx, dy] = [mix(560, 726, come), mix(-160, 540, come) + 7 * Math.sin(t * 2.2)];
    mindDisc(ctx, dx, dy, 112, { on: 1, turn: t * (work > 0 && work < 1 ? 3.4 : 0.6), lamp: [600, -300] });
    for (let i = 0; i < 3; i++) { // what it does runs straight into the computer
      const u = (t * 1.6 + i / 3) % 1;
      if (work <= 0 || work >= 1 || come < 1) break;
      form(ctx, plank(mix(850, 990, u), 500 + i * 38, 46 * Math.sin(Math.PI * u), 9, 4), P.c0);
    }
  }
}
/** A page on the table comes close and hangs on the line, and the other way round. a(t, s), b(t, s) = where it is in the old and in the new picture: [x, y, r, flat], flat = its height there against that of a page we look at from the front · last = how much is written on it in the end */
const pageJoin = (a, b, last = 1) => (next) => ({
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const [from, to] = [a(t, s), b(t, next.s)];
    flight(ctx, u, before, after, {
      a: from, b: to, m: [960, 500, 300], edge: (r) => plank(-r * 0.75, -r, r * 1.5, r * 2, 4),
      carrier(c, [x, y, r], v) {
        const flat = v < 0.5 ? mix(from[3], 1, s2(lin(0.04, 0.44, v))) : mix(1, to[3], s2(lin(0.56, 0.96, v)));
        ghost(c, lin(0.02, 0.16, v) * (1 - lin(0.86, 0.98, v)), (q) => {
          q.save();
          q.translate(x, y);
          q.scale(1, flat);
          sheet(q, 0, -r, { size: (2 * r) / SHEET.h, lamp: [-500, -700], written: mix(1, last, s2(lin(0.12, 0.52, v))) });
          q.restore();
        });
      },
    });
  },
});
/** The second page on the table in the night, as it lies there at this moment */
function lyingPage(t, { lift = 0.12, together = 0 } = {}) {
  const T = paperTable(nightStage(t, lift), together);
  const u = 1.3 + PITCH;
  const [x, y] = T.spot(u, 0);
  const across = T.k(u) * PAGE.w;
  const high = Math.abs(T.spot(u + PAGE.h / 2, 0)[1] - T.spot(u - PAGE.h / 2, 0)[1]);
  const r = across / 2 / (SHEET.w / SHEET.h);
  return [x, y, r, high / (2 * r)];
}
/** A page on the line in 4.15, for the ways in and out */
const onTheLine = (i) => (t, s) => {
  const [k, half] = [nearing(t, s), (HUNG * SHEET.h) / 2];
  return [STAYS[0] + (PINNED[i][0] - STAYS[0]) * k, STAYS[1] + (PINNED[i][1] + half - STAYS[1]) * k, half * k, 1];
};

// ── 4.16: side by side ──
const joined = (t, s) => lin(s.w('robot') - 0.1, s.w('theirs') + 0.25, t);
function nextToTheirs(ctx, t, s) {
  nightTables(ctx, t, { together: joined(t, s), up: s2(lin(s.w('something') - 0.5, s.w('uncanny') + 0.5, t)), lift: 0.12 });
}

// ── 4.17 to 4.22: both on one scale, straight from above ──
// One place is eight seconds on both tables. The views are given as lens() takes them: x and y = where the first edge of both tables is on the screen
const LOW = 1.04; // tilt of the camera when it looks at the work itself
const VIEW = {
  both: { s: 480, x: 70, y: 468, rot: 0, tilt: 0, eye: 540 },
  all: { s: 54, x: 960 - 15.8 * 54 * Math.cos(0.33), y: 486 + 15.8 * 54 * Math.sin(0.33), rot: -0.33, tilt: 0, eye: 540 },
  work: { s: 480, x: 960 - 1.76 * 480, y: 736, rot: 0, tilt: LOW, eye: 736 },
};
const LENGTH = 51 * PITCH + 0.5;
const WIDTH = 0.8;
const GAP = 0.1; // half of the space between the tables
const MIDDLE = GAP + WIDTH / 2; // from the middle of the gap to the middle of a table
const NEAR_GAP = 0.16; // plates and pages lie on the side of the gap, names and cards on the outer side
const NAMES = 0.255; // where those lie, from the middle of the table outwards
const SECONDS = { chatbots: 36 / 8, robots: 40 / 8 }; // in places
const floorOf = () => memo('floor of the tables', () => plate(W + 200, 1280, (x, y) => 0.1 + 0.55 * Math.exp(-((Math.hypot((x - 1240) / 1000, (y - 420) / 560)) ** 1.8)), [[0, '#04061c'], [0.5, '#0d1548'], [1, '#22347e']], { grain: 0.3 }));
const PAPER_CARD = matter('#e6ddd2', '#fffaf0', '#8f8abf', '#ffffff');
/** A card that lies flat: a small line and a number. x, y = its middle */
function flatCard(ctx, x, y, w, h, small, big, { land = 1, size = 78 } = {}) {
  if (land <= 0) return;
  const high = 1 - s2(land);
  scaled(ctx, x, y - 60 * high, 1 + 0.35 * high, (c) => {
    c.globalAlpha *= lin(0, 0.3, land);
    form(c, plank(-w / 2 + 8 + 40 * high, -h / 2 + 10 + 60 * high, w, h, 8), 'rgba(4,6,30,.5)');
    part(c, plank(-w / 2, -h / 2, w, h, 8), PAPER_CARD, [600, -900], { edge: 0.02, wrap: 0.5, dark: 0.3 });
    if (small) type(c, small, 0, -h / 2 + 38, { size: 27, font: 'sans', weight: 700, sp: 1.8, align: 'center', color: '#8a4b2a' });
    label(c, big, 0, small ? h / 2 - 20 : size * 0.34, { size, align: 'center', color: '#1b1f55' });
  });
}
/** What the seconds are at every moment */
const beats = (s) => ({
  measured: { chatbots: (t) => SECONDS.chatbots * lin(s.w('chatgpt'), s.w('thirty') + 0.1, t), robots: (t) => SECONDS.robots * lin(s.w("april's") - 0.05, s.w("april's") + 1.4, t) }, // how far the time has run, in places
  flips: Array.from({ length: 5 }, (_, i) => s.w("april's") + 0.08 + i * 0.27),
  more: (i) => s.r('4.19') + 0.02 + ((i - 5) / 46) * 1.62,
});
/** Where the camera is: a view for lens() */
function viewAt(t, s) {
  const steps = [
    [VIEW.both, VIEW.all, s.r('4.19') + 0.08, 1.35], [VIEW.all, VIEW.work, s.r('4.20') - 0.72, 1.3],
    [VIEW.work, VIEW.both, s.r('4.21') - 0.42, 1.15],
  ];
  const [from, to, start, long] = [...steps].reverse().find(([, , begin]) => t >= begin) ?? steps[0];
  const u = s2(lin(start, start + long, t));
  // while a picture stands, the look goes on creeping, and it lets go again during the next move
  const creep = (begin, end, more) => more * lin(begin, end, t) * (1 - s2(lin(end, end + 0.9, t)));
  // closer where there is room round the edges
  const near = 1 + creep(s.r('4.19') + 1.43, s.r('4.20') - 0.72, 0.02) + creep(s.r('4.20') + 0.58, s.r('4.21') - 0.42, 0.035);
  // and along the tables where both fill the picture from top to bottom
  const slide = creep(s.a + 0.66, s.r('4.19') + 0.08, 46) + creep(s.r('4.21') + 0.73, s.r('4.22') + 1, 46);
  const view = zoomTo(from, to, u);
  const eye = mix(from.eye, to.eye, u);
  return { s: view.s * near, x: 960 + (view.x - 960) * near + slide, y: eye + (view.y - eye) * near, rot: mix(from.rot, to.rot, u), tilt: mix(from.tilt, to.tilt, u), eye };
}
/** The light over both tables: from straight above it comes from the upper left, near the tables it is the lamp that hangs there */
const lampAt = (low) => [mix(1, 3.75, low), 2.9, mix(2.4, 1.3, low)];
/** The floor under the tables. Its boards show how far we are and how fast we move */
function boards(ctx, S) {
  ctx.drawImage(floorOf(), -100, -100);
  for (let i = -9; i <= 9; i++) {
    const z = i * 0.93 + 0.4;
    if (S.before(z) < 0.5) continue; // behind the lens
    form(ctx, [[-14, z], [48, z], [48, z + 0.02], [-14, z + 0.02]].map(([u, v]) => S.pt(u, 0, v)), 'rgba(130,150,230,.13)');
    for (let u = -14 + (((i * 5) % 7) + 7) % 7; u < 48; u += 5.2) {
      const [px] = S.pt(u, 0, z);
      if (px > -100 && px < W + 100) form(ctx, [[u, z], [u + 0.02, z], [u + 0.02, z + 0.93], [u, z + 0.93]].map(([a, b]) => S.pt(a, 0, b)), 'rgba(130,150,230,.13)');
    }
  }
}
/** One table with its cloth, only as much of it as we see. long = how far it reaches, low 0..1 = how far the camera has come down, stitches 0..1 = the marks for every eight seconds */
function lengthOfCloth(ctx, S, view, name, { long, low, stitches }) {
  const { s: k, x, rot } = view;
  const [z, light, side] = name === 'robots' ? [MIDDLE, WARM.cloth, -1] : [-MIDDLE, COOL.cloth, 1];
  const margin = 260 + 900 * low;
  const from = clamp((-margin - x) / k / Math.cos(rot), 0, LENGTH);
  const to = Math.min(clamp((W + margin - x) / k / Math.cos(rot), 0, LENGTH), long);
  const T = tableOn(S, { at: [from, z], length: Math.max(0.1, to - from), width: WIDTH, lamp: lampAt(low) });
  const half = WIDTH / 2;
  ctx.save();
  ctx.translate(0.05 * k, 0.07 * k);
  form(ctx, [[0, -half], [to - from, -half], [to - from, half], [0, half]].map(([u, v]) => T.spot(u, v)), `rgba(3,4,24,${0.55 * (1 - low)})`);
  ctx.restore();
  ghost(ctx, lin(0, 0.3, low), (c) => cloth(c, T, { light, hem: 0.36 * lin(0, 0.5, low) + 0.001, shade: 0.45 * low, legs: low > 0.5 ? '#1c1a48' : null })); // what hangs down comes and goes softly
  cloth(ctx, { ...T, S: { ...S, above: true } }, { light }); // the top alone
  if (low > 0) form(ctx, [[0, 0.004], [to - from, 0.004], [to - from, -0.02], [0, -0.02]].map(([u, aside], i) => T.spot(u, aside - half, i > 1 ? -0.012 * low : 0)), light.ground); // the bend between the top and the side
  if (stitches <= 0) return;
  ctx.save();
  ctx.globalAlpha *= stitches;
  for (let i = Math.max(1, Math.ceil(from / PITCH)); i * PITCH < to; i++) form(ctx, [[-0.006, half], [0.006, half], [0.006, half - 0.06], [-0.006, half - 0.06]].map(([u, v]) => T.spot(i * PITCH - from + u, side * v)), '#fff6e6');
  ctx.restore();
}
const WRITTEN = 1; // the page that stands up and fills with code in 4.20
/** Everything that is written on the tables and between them: the scale, the running time, names, cards, source. names 0..1 = how much of it is there */
function onTheCloth(ctx, t, s, { view, S, robots, chatbots, names, spent, measured }) {
  const { s: k } = view;
  const across = S.pt(0, TABLE_HIGH, 0)[1]; // the middle of the gap
  const half = WIDTH / 2;
  // the time runs along each table and stays where it ends
  for (const [name, T, side, glow] of [['chatbots', chatbots, 1, P.c1], ['robots', robots, -1, P.g2]]) {
    const run = measured[name](t);
    const a = names * lin(0, 0.15, run);
    if (a <= 0) continue;
    const [u, busy] = [run * PITCH, lin(0, 0.12, SECONDS[name] - run)];
    ctx.save();
    ctx.globalAlpha *= a;
    halo(ctx, ...T.spot(u, side * NEAR_GAP), 0.46 * k, glow, 0.25 + 0.5 * busy, { grain: 0.3 });
    form(ctx, [[u - 0.006, -half], [u + 0.006, -half], [u + 0.006, half], [u - 0.006, half]].map(([a_, v]) => T.spot(a_, v)), '#f6fdff');
    ctx.restore();
  }
  // the common scale runs between the two tables
  const scale = names * (1 - s2(lin(s.r('4.20') - 0.9, s.r('4.20') - 0.7, t)));
  if (scale > 0) {
    for (let i = 1; i <= 5; i++) {
      const [px] = robots.spot(i * PITCH, 0);
      type(ctx, i === 5 ? '40 SEC' : String(i * 8), px - (i === 5 ? 24 : 0), across + 16, { size: 44, font: 'sans', weight: 700, sp: 1, align: i === 5 ? 'left' : 'center', color: '#dbe3ff', a: scale * (i === 5 ? lin(4.6, 4.92, measured.robots(t)) : lin(i + 0.16, i + 0.36, spent)) });
    }
    // the mind of the chatbots rolls along it and writes page after page
    const start = s.w('chatgpt') - 0.25;
    const r = 0.078 * k * bk(lin(start, start + 0.4, t)) * scale * (1 - s2(lin(s.w("april's") - 0.35, s.w("april's") + 0.05, t)));
    const [px] = chatbots.spot(spent * PITCH, 0);
    if (r > 1) mindDisc(ctx, px, across, r, { turn: (spent * PITCH * k) / (0.078 * k), lamp: [px - 300, -400] });
  }
  // the names, on the outer side of each table
  for (const [T, side, name, unitLine, colour] of [[robots, 1, 'ROBOTS', '1 PLATE = 8 SEC', '#ffe9c0'], [chatbots, -1, 'CHATBOTS', '1 PAGE = 8 SEC', '#dcecff']]) {
    const [px, py] = T.spot(0.06, side * NAMES);
    const y = side > 0 ? py + 30 : py + 6;
    type(ctx, name, px, y, { size: 84, color: '#fffaf0', a: names });
    type(ctx, unitLine, px + widthOf(ctx, name, { size: 84 }) + 26, y - 4, { size: 32, font: 'sans', weight: 700, sp: 0.6, color: colour, a: names });
  }
  // the cards at the two ends
  const card = (T, end, side, small, big, start) => {
    const [px, py] = T.spot(end * PITCH - 0.48, side * NAMES);
    ghost(ctx, names, (q) => scaled(q, px, py, k / 480, (c) => flatCard(c, 0, 0, 446, 138, small, big, { land: lin(start, start + 0.4, t), size: 95 })));
  };
  card(chatbots, SECONDS.chatbots, -1, 'CHATGPT · NOV 2022', '≈ 36 SEC', s.w('thirty') - 0.3);
  card(robots, SECONDS.robots, 1, 'APRIL 2026', '≈ 40 SEC', s.w('forty') - 0.3);
  // the source stands below the name of its table
  const cited = at(t, s.w('chatgpt') + 0.1, 0.4, s2) * (1 - s2(lin(s.r('4.19') - 0.1, s.r('4.19') + 0.2, t)));
  const [sx, sy] = chatbots.spot(0.06, -NAMES);
  if (cited > 0) sourceWithSign(ctx, 'METR · TIME HORIZONS, GPT-3.5 ≈ 36 S AT 50 % · 2025', sx, sy + 50, { a: cited, color: '#eaf4ff' });
}
/** One picture of both tables */
function onOneScale(ctx, t, s, view) {
  const { s: k, x } = view;
  const S = lens(view);
  const low = view.tilt / LOW;
  const [robots, chatbots] = [MIDDLE, -MIDDLE].map((z) => tableOn(S, { at: [0, z], length: LENGTH, width: WIDTH, lamp: lampAt(low) }));
  const { measured, flips, more } = beats(s);
  const close = lin(150, 300, k); // the small things show only when we are near
  const names = close * (1 - lin(0, 0.12, low)); // the writing lies flat, so it is there only from straight above
  const dealt = (i) => (i < 5 ? 1 : lin(more(i), more(i) + 0.34, t));
  const last = Array.from({ length: 51 }, (_, i) => i).filter((i) => dealt(i) > 0).length;
  const back = 1 - s2(lin(s.r('4.21') - 0.15, s.r('4.21') + 0.35, t)); // the work goes when we are above the tables again
  const place = (i) => (i + 0.5) * PITCH;
  const held = [0, 1, 2, 3, 4].map((i) => carried(i, t, s, low));
  boards(ctx, S);
  kitchenBehind(ctx, S, low);
  pendant(ctx, S, t, low);
  const him = low > 0 && waiter(S, robots, t, s, low, Object.fromEntries([3, 4].map((i) => [i, [place(i) + held[i].du, -NEAR_GAP + held[i].dv + PLATE * 0.9, held[i].lift]])));
  if (him) him.body(ctx);
  // the robots' table. Forty seconds are five plates, face down until it is their turn
  lengthOfCloth(ctx, S, view, 'robots', { long: Math.max(8.4, (last + 0.6) * PITCH), low, stitches: close });
  if (low > 0) halo(ctx, ...robots.spot(3.1, 0), 700, P.amber, 0.34 * low, { flat: 0.4, grain: 0.4 });
  places(robots, last, (i, u) => {
    const drop = dealt(i);
    const over = i < 5 ? Math.PI * (1 - s2(lin(flips[i] - 0.12, flips[i] + 0.2, t))) : 0;
    if (i < 5 && k > 200) {
      cutlery(ctx, robots, 'fork', u - 0.258, -NEAR_GAP, { light: WARM.steel });
      cutlery(ctx, robots, 'knife', u + 0.258, -NEAR_GAP, { light: WARM.steel });
    }
    if (over > 1.45 && over < 1.69) return;
    const { du, dv, lift, roll } = held[i] ?? { du: 0, dv: 0, lift: 0, roll: 0 };
    ctx.save();
    ctx.globalAlpha *= i < 5 ? 1 : lin(0, 0.4, drop);
    dish(ctx, robots, u + du, -NEAR_GAP + dv, {
      r: PLATE, light: WARM.china, lift: lift + (i < 5 ? 0.3 * Math.sin(over) : 0.5 * (1 - drop) ** 2), turn: over, roll, shadow: k > 100,
      food: i < 5 && low > 0 ? (c, on) => foldedShirt(c, on, i, robots.lamp, lin(0, 0.12, low) * back) : null,
    });
    ctx.restore();
  });
  if (him) him.hands(ctx);
  // the table of the chatbots: thirty-six seconds are four and a half pages
  lengthOfCloth(ctx, S, view, 'chatbots', { long: LENGTH, low, stitches: close });
  const code = at(t, s.w('code') - 0.3, 0.4, s2) * back;
  const spent = measured.chatbots(t);
  const written = (i) => clamp((spent - i) * (i === 4 ? 2 : 1)) * clamp(1 - code * 8);
  const rise = s2(lin(s.w('code') - 0.3, s.w('code') + 0.45, t)) * (1 - s2(lin(s.r('4.21') - 0.62, s.r('4.21') + 0.1, t)));
  places(chatbots, 4, (i, u) => {
    if (i === WRITTEN && rise > 0) return;
    page(ctx, chatbots, u, NEAR_GAP, { ...PAGE, light: COOL.paper, written: written(i), ink: INK });
    braces(ctx, chatbots, u, NEAR_GAP, 0.26, code);
  });
  if (chatbots.seen(4.5 * PITCH)) {
    halfPage(ctx, { ...chatbots, spot: (u, v, up) => chatbots.spot(u, v + NEAR_GAP, up) }, 4.5 * PITCH, { written: written(4) });
    if (code > 0) { // half a page holds half of it
      ctx.save();
      ctx.beginPath();
      [[-0.4, -0.4], [0, -0.4], [0, 0.4], [-0.4, 0.4]].forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](...chatbots.spot(4.5 * PITCH + a, NEAR_GAP + b)));
      ctx.clip();
      braces(ctx, chatbots, 4.5 * PITCH, NEAR_GAP, 0.26, code);
      ctx.restore();
    }
  }
  if (rise > 0) {
    const typed = lin(s.w('code') + 0.1, s.w('tests') + 0.35, t);
    const line = standingPage(ctx, chatbots, place(WRITTEN), NEAR_GAP, { ...PAGE, rise, spot: [430, 490], typed, t });
    const come = s2(lin(s.w('code') - 0.35, s.w('code') + 0.3, t)) * (1 - s2(lin(s.r('4.21') - 0.75, s.r('4.21') - 0.2, t)));
    writer(ctx, mix(900, 806, come), mix(-330, 350, come) + 9 * Math.sin(t * 2.2), 88, line, t, come * lin(0, 0.03, typed) * lin(1, 0.97, typed));
  }
  if (names > 0) onTheCloth(ctx, t, s, { view, S, robots, chatbots, names, spent, measured });
  // how far it goes from here
  const far = 1 - lin(60, 110, k);
  if (far > 0) {
    const [ex, ey] = robots.spot(51 * PITCH, WIDTH / 2);
    flatCard(ctx, ex - 640, ey + 14, 620, 172, '', 'π1 · ≈ 7 MIN', { land: lin(s.w('nearly') - 0.15, s.w('nearly') + 0.25, t) * far, size: 124 });
    const [fx, fy] = robots.spot(5 * PITCH, WIDTH / 2);
    ctx.save();
    ctx.globalAlpha *= far;
    form(ctx, capsule([fx, fy - 6], [fx, fy - 74], 2.5), '#e6ecff');
    label(ctx, '≈ 40 SEC', fx - 20, fy - 92, { size: 68, color: P.cream });
    ctx.restore();
  }
  return { S, robots, chatbots };
}
/** DIFFERENT WORK · DIFFERENT TESTS: it stands over the work, and when the camera is up again it stands between the tables, beside the two numbers, until the last line needs the place */
function differentWork(ctx, t, s, view) {
  const low = view.tilt / LOW;
  const near = low > 0.5;
  const there = near ? lin(0.78, 0.97, low) : lin(0.25, 0.04, low);
  const gone = there * (1 - s2(lin(s.w('stood') - 0.4, s.w('stood') - 0.12, t)));
  if (t < s.w('different') - 0.1 || gone <= 0) return;
  const y = near ? 116 : lens(view).pt(0, TABLE_HIGH, 0)[1] + 26;
  const style = { size: near ? 98 : 80, color: P.cream };
  const [work, tests] = [s.w('different') + 0.05, s.w('different', 1) + 0.02].map((start) => at(t, start - 0.1, 0.35, s2) * gone);
  type(ctx, 'DIFFERENT WORK', 924, y, { ...style, align: 'right', a: work });
  type(ctx, 'DIFFERENT TESTS', 992, y, { ...style, a: tests });
  ctx.save(); // the dot comes with the second half
  ctx.globalAlpha *= tests;
  form(ctx, oval([958, y - 0.31 * style.size], 8), P.cream);
  ctx.restore();
}
/** The one stripe of moonlight across both ends */
const STRIPE = [[1.72, -1.25], [3.16, -1.25], [3.46, 1.25], [2.02, 1.25]];
function twoTables(ctx, t, s) {
  const view = viewAt(t, s);
  const { S, robots } = onOneScale(ctx, t, s, view);
  // the robots' side waits in the shade until April
  const lamp = s2(lin(s.w("april's") - 0.12, s.w("april's") + 0.35, t));
  if (lamp < 1) {
    ctx.save();
    ctx.globalAlpha *= 0.58 * (1 - lamp);
    const half = WIDTH / 2;
    form(ctx, [[-0.02, -half], [8.6, -half], [8.6, half + 0.2], [-0.02, half + 0.2]].map(([u, v]) => robots.spot(u, v)), '#0d0828');
    ctx.restore();
  }
  // his hand turns the plates over, one after the other
  const [first, done] = [s.w("april's") - 0.05, s.w("april's") + 1.32];
  const reach = s2(lin(first - 0.32, first + 0.02, t)) * (1 - s2(lin(done, done + 0.34, t)));
  if (reach > 0) {
    const run = lin(first, done, t) * 4.7 + 0.12;
    const [x, y] = robots.spot(run * PITCH, -NEAR_GAP + 0.34);
    turningHand(ctx, x, y, view.s, reach, 0.5 + 0.5 * Math.cos(2 * Math.PI * run));
  }
  // the clock of the moon
  const night = at(t, s.r('4.21') + 0.2, 0.8, s2);
  if (night > 0) {
    dim(ctx, night * 0.56, '#04061f');
    const shine = s2(lin(s.w('clock') - 0.1, s.w('stand') + 0.1, t));
    if (shine > 0) {
      // it wanders in from the left, slows down where both numbers are and creeps on like the hand of a clock
      const slide = 4.2 * (1 - shine) + 0.12 - 0.05 * Math.max(0, t - s.w('stand'));
      ctx.save();
      ctx.beginPath();
      STRIPE.forEach(([u, v], i) => ctx[i ? 'lineTo' : 'moveTo'](...S.pt(u - slide, TABLE_HIGH, v * 1.1)));
      ctx.clip();
      onOneScale(ctx, t, s, view);
      const [mx, my] = S.pt(2.7 - slide, TABLE_HIGH, 0);
      halo(ctx, mx, my, 760, '#cfe0ff', 0.42, { grain: 0.3 });
      ctx.restore();
    }
  }
  differentWork(ctx, t, s, view);
  const day = at(t, s.w('stood') - 0.08, 0.4, s2);
  if (day > 0) { // written on the dark floor between the two tables, the moon does not reach down there
    const [px, py] = S.pt(2.62, TABLE_HIGH, 0);
    ctx.save();
    ctx.globalAlpha *= day;
    form(ctx, plank(-120, py - GAP * view.s, W + 240, 2 * GAP * view.s), '#070b2e');
    ctx.restore();
    type(ctx, 'THE DAY CHATGPT ARRIVED', px, py + 28, { size: 86, align: 'center', color: '#ffffff', a: day });
  }
}

// ── 4.22: the same two tables in the night, one of them goes on and on ──
const START = 1.3; // metres to the first plate
const endOf = (name) => START + (SECONDS[name] - 0.5) * PITCH;
/** The camera rises until we see how far it goes. up 0..1 */
function horizonTables(up) {
  const S = stage({ x: 0, h: mix(1.62, 3.2, up), d: mix(1.6, 3.5, up), yh: mix(372, 236, up), f: 1240 });
  const table = (x) => tableOn(S, { at: [x, -1.2], angle: Math.PI / 2, length: START + 51 * PITCH, width: 0.96, lamp: FAR_LAMP });
  return { S, chatbots: table(-APART), robots: table(APART) };
}
const UNLIT = matter('#8f6a6a', '#d9b08c', '#43305e', '#ffe6c0'); // a plate the light has not reached yet
const risen = (t, s) => 0.9 * q4(lin(s.r('4.22') + 0.35, s.w('past') + 0.7, t)) + 0.1 * lin(s.w('past'), s.w('past') + 2.4, t); // and then on, slowly
function beyond(ctx, t, s) {
  const up = risen(t, s);
  const { S, chatbots, robots } = horizonTables(up);
  const ground = S.yh - 372;
  ctx.drawImage(sky(), -100, -160 + ground);
  stars(ctx, t, { below: 400 + ground });
  const [mx, my, mr] = [430, 212 + 0.6 * ground, 118];
  moon(ctx, mx, my, mr, { glow: 1 });
  ctx.save();
  ctx.translate(0, ground);
  hills().forEach((hill, i) => form(ctx, hill, ['#101a58', '#0b1346'][i], sh(960, 330, 960, 470, '#4a62c4', 0.7)));
  form(ctx, plank(-120, 384, W + 240, 900), '#0a1040', sh(960, 380, 960, 800, '#27398c', 0.85));
  ctx.restore();
  cloth(ctx, chatbots, { light: COOL.cloth, legs: '#0a1040', sway: t });
  cloth(ctx, robots, { light: WARM.cloth, legs: '#0a1040', sway: t + 2 });
  const ends = [['chatbots', chatbots, '≈ 36 SEC', -1], ['robots', robots, '≈ 40 SEC', 1]];
  for (const [name, T, , side] of ends) { // the moon still lies across both ends
    const u = endOf(name);
    form(ctx, [[u - 0.62, -0.48], [u, -0.48], [u, 0.48], [u - 0.62, 0.48]].map(([a, b]) => T.spot(a, b)), 'rgba(214,228,255,.42)');
    form(ctx, [[u, -0.48], [u + 0.03, -0.48], [u + 0.03, 0.48], [u, 0.48]].map(([a, b]) => T.spot(a, b)), '#f2fbff');
    const [x, y] = T.spot(u, -side * 0.48);
    form(ctx, plank(Math.min(x, x + side * 74), y - 2, 74, 4), '#f2fbff');
  }
  places(chatbots, 4, (i, u) => page(ctx, chatbots, u, 0, { ...PAGE, angle: -Math.PI / 2, light: COOL.paper, ink: INK }), { first: START });
  halfPage(ctx, chatbots, START + 4 * PITCH, { angle: -Math.PI / 2 });
  // a wave of light runs over all the plates that the other table does not have
  const wave = mix(4, 52, lin(s.w('already') - 0.25, s.w('past') + 0.15, t) ** 1.5);
  places(robots, 51, (i, u) => {
    const lit = i < 5 || i < wave;
    const jump = 0.16 * Math.sin(Math.PI * lin(i - 1, i + 4, wave));
    dish(ctx, robots, u, 0, { r: PLATE, light: lit ? WARM.china : UNLIT, lift: i < 5 ? 0 : jump });
  }, { first: START });
  halo(ctx, ...robots.spot(START + wave * PITCH, 0), 40 + 0.5 * robots.k(START + wave * PITCH), '#eaf6ff', 0.9 * at(t, s.w('already') - 0.35, 0.3, s2) * lin(52, 49, wave), { grain: 0.2 });
  for (const [name, T, text, side] of ends) {
    const [x, y] = T.spot(endOf(name), -side * 0.48);
    label(ctx, text, x + side * 98, y + 28, { size: 92, align: side < 0 ? 'right' : 'left', color: P.cream });
  }
  // the sign at the far end
  const [fx, fy] = robots.spot(robots.length - 0.3, 0);
  const foot = [fx, Math.min(fy, S.yh + 90)];
  const board = [fx, S.yh - 74];
  halo(ctx, ...board, 420, P.c1, 0.35 + 0.35 * lin(48, 52, wave), { grain: 0.4 });
  form(ctx, capsule(foot, board, 3, 4), '#e8fbff');
  flatCard(ctx, ...board, 470, 118, '', 'π1 · ≈ 7 MIN', { size: 92 });
  const well = at(t, s.w('well') - 0.08, 0.35, s2);
  if (well > 0) type(ctx, 'WELL PAST IT', 1490, S.yh + 262, { size: 128, align: 'center', color: '#f3f6ff', a: well });
}
/** The last of the five plates comes close, and we look along the table instead of down on it */
const plateToHorizon = (next) => ({
  k: 'fn', lead: 0.3, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const view = viewAt(t, s);
    const [x, y] = plateFromAbove(view, 4);
    const { robots } = horizonTables(risen(t, next.s));
    const place = START + 4 * PITCH;
    const across = PLATE * robots.k(place);
    const flat = Math.abs(robots.spot(place + PLATE, 0)[1] - robots.spot(place - PLATE, 0)[1]) / (2 * across);
    flight(ctx, u, before, after, {
      a: [x, y, PLATE * view.s], b: [...robots.spot(place, 0), across], m: [960, 500, 330],
      carrier(c, [px, py, r], v) {
        ghost(c, lin(0.03, 0.14, v) * (1 - lin(0.88, 1, v)), (q) => {
          q.save();
          q.translate(px, py);
          q.scale(1, mix(1, flat, s2(lin(0.56, 0.96, v))));
          silverPlate(q, 0, 0, r);
          q.restore();
        });
      },
    });
  },
});
/** A plate from above in the light of the moon */
function silverPlate(ctx, x, y, r) {
  part(ctx, oval([x, y], r, r, 0, 90), WARM.china, [x + 300, y - 800], { edge: 0.04 });
  part(ctx, oval([x, y], r * 0.68, r * 0.68, 0, 80), WARM.china, [x - 300, y + 800], { edge: 0.06 });
}
/** Where plate i lies on the screen when we look straight down */
const plateFromAbove = (view, i) => tableOn(lens(view), { at: [0, MIDDLE], length: LENGTH, width: WIDTH }).spot((i + 0.5) * PITCH, -NEAR_GAP);
/** The moon comes close and is the first plate */
const moonToPlate = () => ({
  k: 'fn', lead: 0.55, dur: 1.2,
  fn(ctx, u, before, after, t) {
    flight(ctx, u, before, after, {
      a: MOONRISE(1), b: [...plateFromAbove(VIEW.both, 0), PLATE * VIEW.both.s], m: [900, 470, 330],
      carrier(c, [x, y, r], v) {
        const share = s2(lin(0.3, 0.6, v));
        if (share < 1) moon(c, x, y, r, { glow: (1 - share) * lin(0.2, 0.42, v) }); // the night around it has its own glow until then
        const china = matter('#6f5f6c', '#a58f8c', '#33233f', '#c9b4a8'); // it lies in the shade until April
        ghost(c, share * (1 - lin(0.86, 1, v)), (q) => {
          part(q, oval([x, y], r, r, 0, 90), china, [x + 300, y - 800], { edge: 0.04 });
          part(q, oval([x, y], r * 0.56, r * 0.56, 0, 80), china, [x - 300, y + 800], { edge: 0.06 });
        });
      },
    });
  },
});
export { beyond, flatCard, ringsToBloom };
export default (T, onwards) => [
  { id: '4.14', draw: secondClue, out: pageJoin((t, s) => lyingPage(t, { lift: clueLift(t, s) }), onTheLine(0), 0) },
  { id: '4.15', draw: sameTask, out: pageJoin(onTheLine(1), (t, s) => lyingPage(t, { together: joined(t, s) })) },
  { id: '4.16', draw: nextToTheirs, out: moonToPlate },
  { id: '4.17', draw: twoTables, out: plateToHorizon },
  { id: '4.22', draw: beyond, out: onwards },
];
