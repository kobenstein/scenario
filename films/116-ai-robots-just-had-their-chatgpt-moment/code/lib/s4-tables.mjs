// 4.14 to 4.22, the second clue: the popcorn opens like a flower and shows the table of the chatbots, a page of paper for every eight seconds. The table of the robots comes next to it, and on one common scale the two ends lie side by side.
import { at, bk, clamp, even, form, halo, limb, lin, memo, mix, osc, P, personS, plate, s2, scaled, sh, spline, stage, type, W, xo, zoomTo } from '../../../../bausatz/index.mjs';
import { above, capsule, cloth, cutlery, dish, GOLD, label, LINEN, matter, mindDisc, other, oval, page, part, PITCH, places, plank, SHELL, tableOn, tomato } from './signs.mjs';
import { dim, flight, moon, pool, puff, sourceWithSign, stars, WOOD } from './s4.mjs';
import { fromAbove, PIT } from './s4-brain.mjs';

// ── the two tables run out into the night ──
const NIGHT = { x: 0, h: 1.5, d: 1.6, yh: 372, f: 1240 };
const FAR_LAMP = [0.4, 3.4, 9];
const APART = 0.565; // metres from the middle between the tables to the middle of each
const PAGE = { w: 0.3, h: 0.38 };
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
  cloth(ctx, paper, { light: LINEN.moon, sway: t, legs: '#0a1040' });
  places(paper, 4, (i, u) => page(ctx, paper, u, 0, { ...PAGE, angle: -Math.PI / 2, light: 'hall', ink: '#27337c' }), { first: 1.3 });
  halfPage(ctx, paper, 1.3 + 4 * PITCH);
  if (together > 0) {
    const plates = tableOn(S, { at: [mix(3.4, APART, xo(together)), -1.2], angle: Math.PI / 2, length: 24, width: 0.96, lamp: FAR_LAMP });
    cloth(ctx, plates, { light: LINEN.moon, sway: t + 2, legs: '#0a1040' });
    places(plates, 5, (i, u) => {
      cutlery(ctx, plates, 'fork', u - 0.02, 0.2, { angle: -Math.PI / 2, light: 'hall' });
      cutlery(ctx, plates, 'knife', u - 0.02, -0.2, { angle: -Math.PI / 2, light: 'hall' });
      dish(ctx, plates, u, 0, { light: 'hall' });
    }, { first: 1.3 });
  }
  return paper;
}
const MOONRISE = (up) => [1180, mix(520, 196, up), 118];
/** The first half of a page: the last four of thirty-six seconds */
function halfPage(ctx, T, u, options = {}) {
  ctx.save();
  ctx.beginPath();
  const half = PAGE.w; // generous across, exact along
  [[u - 0.4, -half], [u, -half], [u, half], [u - 0.4, half]].forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](...T.spot(a, b, 0.004)));
  ctx.clip();
  page(ctx, T, u, 0, { ...PAGE, angle: T.S.above ? 0 : -Math.PI / 2, light: 'hall', ink: '#27337c', ...options });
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
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.08, u);
    bloom(ctx, 0, w, [mix(PIT[0], 960, u), mix(PIT[1], 560, u)]);
    ctx.restore();
    return undefined;
  },
});

// ── 4.15: a person does the task, then the disc does it alone ──
const DESK_Y = 792;
const SCREEN_LAMP = [1010, 470];
const study = () => memo('study wall', () => plate(W + 200, 1280, (x, y) => 0.12 + 0.8 * Math.exp(-((Math.hypot((x - 1000) / 760, (y - 540) / 470)) ** 1.7)), [[0, '#080a2a'], [0.4, '#141f5e'], [0.75, '#2a4a8e'], [1, '#5a93b8']], { grain: 0.26 }));
const PINNED = [[1290, 96], [1590, 96]];
const SHEET = { w: 236, h: 316 };
/** A finished page from the front. x, y = middle of its upper edge */
function sheet(ctx, x, y, { written = 1, size = 1, angle = 0, lamp = SCREEN_LAMP } = {}) {
  scaled(ctx, x, y, size, (c) => {
    const { w, h } = SHEET;
    form(c, plank(-w / 2 + 14, 18, w, h, 4), 'rgba(4,6,30,.45)');
    part(c, plank(-w / 2, 0, w, h, 4), matter('#e6dfe0', '#ffffff', '#9a93c4', '#ffffff'), [lamp[0] - x, lamp[1] - y], { edge: 0.02, wrap: 0.6, dark: 0.3 });
    [0.74, 0.5, 0.6, 0.42, 0.66, 0.36, 0.56, 0.3].forEach((long, i) => {
      const share = clamp(written * 8 - i);
      if (share > 0) form(c, plank(-w * 0.38 + [0, 22, 40, 40, 22, 40, 22, 0][i], 42 + i * 32, w * long * share, 11, 5), i % 3 ? '#33408c' : '#1d8fae');
    });
  }, angle);
}
function sameTask(ctx, t, s) {
  ctx.drawImage(study(), -100, -100);
  const [done, swap, alone] = [s.w('person'), s.w('whether') - 0.1, s.w('alone')];
  const leave = s2(lin(swap, swap + 0.8, t));
  const work = t < swap ? lin(s.a + 0.6, done - 0.1, t) : lin(swap + 0.75, alone - 0.1, t);
  halo(ctx, 900, 480, 620, P.c1, 0.42, { grain: 0.4 });
  // the line the pages hang on
  form(ctx, limb(spline([[1080, 70], [1420, 92], [2040, 60]], 20), [3, 3], 30), '#8fa0e6');
  const hang = (i, start, name) => {
    if (t < start - 0.42) return;
    const fly = s2(lin(start - 0.42, start + 0.02, t));
    const [x, y] = PINNED[i];
    const swing = 0.05 * Math.exp(-2.4 * Math.max(0, t - start)) * Math.sin(8 * (t - start));
    sheet(ctx, mix(1010, x, fly), mix(420, y, fly) - 90 * Math.sin(Math.PI * fly), { size: mix(0.35, 1, fly), angle: fly < 1 ? 0.5 * (1 - fly) : swing });
    if (fly >= 1) for (const side of [-1, 1]) part(ctx, plank(x + side * 78 - 7, y - 20, 14, 42, 4), WOOD.warm, SCREEN_LAMP);
    type(ctx, name, x, y + SHEET.h + 78, { size: 70, align: 'center', color: i ? P.c0 : P.cream, a: at(t, start + 0.02, 0.3, s2) });
  };
  hang(0, done, 'A PERSON');
  hang(1, alone + 0.1, 'ALONE');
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
/** A page on the table comes close and hangs on the line, and the other way round. a(t, s), b(t, s) = where it is in the old and in the new picture: [x, y, r, flat], flat = its height there against that of a page we look at from the front */
const pageJoin = (a, b) => (next) => ({
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const [from, to] = [a(t, s), b(t, next.s)];
    flight(ctx, u, before, after, {
      a: from, b: to, m: [960, 500, 300], edge: (r) => plank(-r * 0.75, -r, r * 1.5, r * 2, 4),
      carrier(c, [x, y, r], v) {
        const a0 = lin(0.02, 0.16, v) * (1 - lin(0.86, 0.98, v));
        if (a0 <= 0) return;
        const flat = v < 0.5 ? mix(from[3], 1, s2(lin(0.04, 0.44, v))) : mix(1, to[3], s2(lin(0.56, 0.96, v)));
        c.save();
        c.globalAlpha *= a0;
        c.translate(x, y);
        c.scale(1, flat);
        sheet(c, 0, -r, { size: (2 * r) / SHEET.h, lamp: [-500, -700] });
        c.restore();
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
/** The person's first task comes out of the computer */
const FIRST_PAGE = [1010, 420 + (0.35 * SHEET.h) / 2, (0.35 * SHEET.h) / 2, 1];
const HUNG_PAGE = [PINNED[1][0], PINNED[1][1] + SHEET.h / 2, SHEET.h / 2, 1];

// ── 4.16: side by side ──
const joined = (t, s) => lin(s.w('robot') - 0.1, s.w('theirs') + 0.25, t);
function nextToTheirs(ctx, t, s) {
  nightTables(ctx, t, { together: joined(t, s), up: s2(lin(s.w('something') - 0.5, s.w('uncanny') + 0.5, t)), lift: 0.12 });
}

// ── 4.17 to 4.22: both on one scale, straight from above ──
// One place is eight seconds on both tables. k = px per metre, x and y = where the first edge of both tables is on the screen
const VIEW = {
  both: { s: 360, x: 356, y: 456, rot: 0 },
  all: { s: 54, x: 960 - 15.8 * 54 * Math.cos(0.33), y: 486 + 15.8 * 54 * Math.sin(0.33), rot: -0.33 },
  gap: { s: 640, x: 960 - 1.52 * 640, y: 456, rot: 0 },
  past: { s: 360, x: 960 - 9.2 * 360, y: 456, rot: 0 },
};
const LENGTH = 51 * PITCH + 0.5;
const WIDTH = 0.9;
const MIDDLE = 0.155 + WIDTH / 2; // from the middle of the gap to the middle of a table
const NEAR_GAP = 0.13; // plates and pages lie on the side of the gap, the cards on the outer side
const SECONDS = { chatbots: 36 / 8, robots: 40 / 8 }; // in places
const floorOf = () => memo('floor of the tables', () => plate(W + 200, 1280, (x, y) => 0.1 + 0.55 * Math.exp(-((Math.hypot((x - 1240) / 1000, (y - 420) / 560)) ** 1.8)), [[0, '#04061c'], [0.5, '#0d1548'], [1, '#22347e']], { grain: 0.3 }));
const PAPER_CARD = matter('#e6ddd2', '#fffaf0', '#8f8abf', '#ffffff');
/** A card that lies flat: a small line and a number. x, y = its middle */
function flatCard(ctx, x, y, w, h, small, big, { land = 1, number = 1, size = 78 } = {}) {
  if (land <= 0) return;
  const high = 1 - s2(land);
  scaled(ctx, x, y - 60 * high, 1 + 0.35 * high, (c) => {
    c.globalAlpha *= lin(0, 0.3, land);
    form(c, plank(-w / 2 + 8 + 40 * high, -h / 2 + 10 + 60 * high, w, h, 8), 'rgba(4,6,30,.5)');
    part(c, plank(-w / 2, -h / 2, w, h, 8), PAPER_CARD, [600, -900], { edge: 0.02, wrap: 0.5, dark: 0.3 });
    if (small) type(c, small, 0, -h / 2 + 38, { size: 27, font: 'sans', weight: 700, sp: 1.8, align: 'center', color: '#8a4b2a' });
    label(c, big, 0, small ? h / 2 - 20 : size * 0.34, { size, align: 'center', color: '#1b1f55', a: number });
  });
}
const SHIRTS = [matter('#c98a5c', '#ffe0b0', '#5a3350', '#fff0d0'), matter('#7f93d8', '#e6ecff', '#2c3a86', '#ffffff'), matter('#e6ddd2', '#ffffff', '#8f8abf', '#ffffff'), matter('#8a5fa6', '#e8c8f0', '#38246a', '#ffe9ff'), matter('#4f9a94', '#c8f2e2', '#1c4660', '#ffffff')];
/** A folded shirt from above, size = px per unit of 100 = its width */
function shirt(ctx, x, y, size, i, a) {
  scaled(ctx, x, y, size * mix(1.2, 1, a), (c) => {
    c.globalAlpha *= a;
    const cotton = SHIRTS[i % SHIRTS.length];
    const lamp = [300, -600];
    form(c, plank(-46, -52, 104, 124, 8), 'rgba(6,8,40,.42)');
    part(c, plank(-52, -60, 104, 122, 8), cotton, lamp, { edge: 0.05, wrap: 0.5 });
    form(c, plank(-2, -40, 4, 102), cotton.dark);
    for (const by of [-14, 14, 42]) form(c, oval([0, by], 4.4, undefined, 0, 14), cotton.hot);
    for (const side of [-1, 1]) part(c, even([[0, -34, 1], [side * 8, -60, 1], [side * 34, -62, 1], [side * 30, -30, 1]], 30, 0.3), cotton, lamp, { edge: 0.16 });
    form(c, oval([0, -58], 13, 6, 0, 20), cotton.dark);
  });
}
/** What the seconds are at every moment */
const beats = (s) => ({
  pages: Array.from({ length: 5 }, (_, i) => mix(s.w('could') - 0.1, s.w('thirty') + 0.2, i / 4)),
  flips: Array.from({ length: 5 }, (_, i) => s.w("april's") + 0.08 + i * 0.27),
  more: (i) => s.r('4.19') + 0.02 + ((i - 5) / 46) * 1.62,
});
function viewAt(t, s) {
  const steps = [
    [VIEW.both, VIEW.all, s.r('4.19') + 0.08, 1.35], [VIEW.all, VIEW.gap, s.r('4.20') - 0.62, 1.15],
    [VIEW.gap, VIEW.both, s.r('4.21') - 0.35, 1.0], [VIEW.both, VIEW.past, s.r('4.22') + 0.1, 2.1],
  ];
  const [from, to, start, long] = [...steps].reverse().find(([, , begin]) => t >= begin) ?? steps[0];
  const u = s2(lin(start, start + long, t));
  // while a picture stands, the look goes on creeping, and it lets go again during the next move
  const creep = (begin, end, more) => more * lin(begin, end, t) * (1 - s2(lin(end, end + 0.9, t)));
  // closer where there is room round the edges
  const near = 1 + creep(s.r('4.19') + 1.43, s.r('4.20') - 0.62, 0.02) + creep(s.r('4.20') + 0.53, s.r('4.21') - 0.35, 0.05) + creep(s.r('4.22') + 2.2, s.b + 2, 0.09);
  // and along the tables where both fill the picture from top to bottom
  const slide = creep(s.a + 0.66, s.r('4.19') + 0.08, 76) + creep(s.r('4.21') + 0.65, s.r('4.22') + 0.1, 60);
  const view = zoomTo(from, to, u);
  return { s: view.s * near, x: 960 + (view.x - 960) * near + slide, y: 520 + (view.y - 520) * near, rot: mix(from.rot, to.rot, u) };
}
const TABLE_LAMP = [1, 4, 2.4];
/** One picture of both tables. dark = the light in which the moon has not come yet */
function onOneScale(ctx, t, s, view) {
  const { s: k, x, y, rot } = view;
  const S = above({ at: [0, 0], px: [x, y], k, rot, rise: 0.06 });
  const tables = { robots: tableOn(S, { at: [0, MIDDLE], length: LENGTH, width: WIDTH, lamp: TABLE_LAMP }), chatbots: tableOn(S, { at: [0, -MIDDLE], length: LENGTH, width: WIDTH, lamp: TABLE_LAMP }) };
  const { pages, flips, more } = beats(s);
  const close = lin(150, 300, k); // the small things show only when we are near
  const names = close * (1 - lin(380, 470, k)) * lin(-200, 200, x);
  const dealt = (i) => (i < 5 ? 1 : lin(more(i), more(i) + 0.34, t));
  const last = Array.from({ length: 51 }, (_, i) => i).filter((i) => dealt(i) > 0).length;
  ctx.drawImage(floorOf(), -100, -100);
  for (let i = -9; i <= 9; i++) { // floorboards, they show how far we are and how fast we move
    const z = i * 0.93 + 0.4;
    form(ctx, [[-14, z], [48, z], [48, z + 0.02], [-14, z + 0.02]].map(([u, v]) => S.pt(u, 0, v)), 'rgba(130,150,230,.13)');
    for (let u = -14 + (((i * 5) % 7) + 7) % 7; u < 48; u += 5.2) {
      const [px] = S.pt(u, 0, z);
      if (px > -100 && px < W + 100) form(ctx, [[u, z], [u + 0.02, z], [u + 0.02, z + 0.93], [u, z + 0.93]].map(([a, b]) => S.pt(a, 0, b)), 'rgba(130,150,230,.13)');
    }
  }
  // the cloth, only as much of it as we see
  const seen = [clamp((-260 - x) / k / Math.cos(rot), 0, LENGTH), clamp((W + 260 - x) / k / Math.cos(rot), 0, LENGTH)];
  const long = { robots: Math.max(8.4, (last + 0.6) * PITCH), chatbots: LENGTH };
  for (const [name, z] of [['robots', MIDDLE], ['chatbots', -MIDDLE]]) {
    const [from, to] = [seen[0], Math.min(seen[1], long[name])];
    const piece = tableOn(S, { at: [from, z], length: Math.max(0.1, to - from), width: WIDTH, lamp: TABLE_LAMP });
    ctx.save();
    ctx.translate(0.05 * k, 0.07 * k);
    form(ctx, [[0, -WIDTH / 2], [to - from, -WIDTH / 2], [to - from, WIDTH / 2], [0, WIDTH / 2]].map(([u, v]) => piece.spot(u, v)), 'rgba(3,4,24,.55)');
    ctx.restore();
    cloth(ctx, piece, { light: LINEN.moon });
    if (close > 0) {
      ctx.save();
      ctx.globalAlpha *= close;
      const side = name === 'robots' ? -1 : 1;
      for (let i = Math.max(1, Math.ceil(from / PITCH)); i * PITCH < to; i++) { // a stitch for every eight seconds
        const T = tables[name];
        form(ctx, [[-0.006, 0.45], [0.006, 0.45], [0.006, 0.37], [-0.006, 0.37]].map(([u, v]) => T.spot(i * PITCH + u, side * v)), '#e6ecff');
      }
      ctx.restore();
    }
  }
  const { robots, chatbots } = tables;
  const code = at(t, s.w('code') - 0.12, 0.4, s2) * (1 - s2(lin(s.r('4.21') - 0.3, s.r('4.21') + 0.1, t)));
  const wash = (i) => at(t, s.w('laundry') - 0.1 + 0.09 * i, 0.32, s2) * (1 - s2(lin(s.r('4.21') - 0.3, s.r('4.21') + 0.1, t)));
  // the pages: thirty-six seconds are four and a half
  const written = (i) => lin(pages[i], pages[i] + 0.36, t) * clamp(1 - code * 8);
  places(chatbots, 4, (i, u) => page(ctx, chatbots, u, NEAR_GAP, { ...PAGE, light: 'hall', written: written(i), ink: '#27337c' }));
  if (chatbots.seen(4.5 * PITCH)) halfPage(ctx, { ...chatbots, spot: (u, v, up) => chatbots.spot(u, v + NEAR_GAP, up) }, 4.5 * PITCH, { written: written(4) });
  if (code > 0) places(chatbots, 4, (i, u) => {
    const [px, py] = chatbots.spot(u, NEAR_GAP);
    type(ctx, '{ }', px, py + 0.055 * k, { size: 0.21 * k, align: 'center', color: '#1b3a8c', a: code });
  });
  // the plates: forty seconds are five of them, face down until it is their turn
  places(robots, last, (i, u) => {
    const drop = dealt(i);
    const over = i < 5 ? Math.PI * (1 - s2(lin(flips[i] - 0.12, flips[i] + 0.2, t))) : 0;
    const lift = i < 5 ? 0.3 * Math.sin(over) : 0.5 * (1 - drop) ** 2;
    if (i < 5 && k > 200) {
      cutlery(ctx, robots, 'fork', u - 0.2, -NEAR_GAP, { light: 'hall' });
      cutlery(ctx, robots, 'knife', u + 0.2, -NEAR_GAP, { light: 'hall' });
    }
    if (over > 1.45 && over < 1.69) return;
    ctx.save();
    ctx.globalAlpha *= i < 5 ? 1 : lin(0, 0.4, drop);
    dish(ctx, robots, u, -NEAR_GAP, { r: 0.15, light: 'hall', lift, turn: over, shadow: k > 100 });
    ctx.restore();
    if (i < 5 && wash(i) > 0) shirt(ctx, ...robots.spot(u, -NEAR_GAP), (0.17 * k) / 100, i, wash(i));
  });
  // the common scale runs between the two tables
  const scale = names * (1 - s2(lin(s.r('4.21') - 0.2, s.r('4.21') + 0.4, t)));
  if (scale > 0) for (let i = 1; i <= 5; i++) {
    const [px, py] = [robots.spot(i * PITCH, -WIDTH / 2)[0], S.pt(0, 0, 0)[1]];
    type(ctx, i === 5 ? '40 SEC' : String(i * 8), px - (i === 5 ? 18 : 0), py + 13, { size: 36, font: 'sans', weight: 700, sp: 1, align: i === 5 ? 'left' : 'center', color: '#c3cdfb', a: scale * at(t, pages[Math.min(i, 5) - 1], 0.3, s2) });
  }
  if (names > 0) for (const [T, name, unitLine] of [[robots, 'ROBOTS', '1 PLATE = 8 SEC'], [chatbots, 'CHATBOTS', '1 PAGE = 8 SEC']]) {
    const [px, py] = T.spot(0, 0);
    type(ctx, name, px - 26, py + 8, { size: 56, align: 'right', color: P.cream, a: names });
    type(ctx, unitLine, px - 26, py + 52, { size: 26, font: 'sans', weight: 600, sp: 0.6, align: 'right', color: '#aebaf2', a: names });
  }
  // the cards at the two ends
  const cardSize = k / 360;
  const cards = close * (1 - lin(400, 520, k));
  if (cards > 0) {
    const card = (T, end, side, small, big, start, number) => {
      const [px, py] = T.spot(end * PITCH - 0.44, side * 0.27);
      scaled(ctx, px, py, cardSize, (c) => {
        c.globalAlpha *= cards;
        flatCard(c, 0, 0, 372, 144, small, big, { land: lin(start, start + 0.4, t), number, size: 90 });
      });
    };
    card(chatbots, SECONDS.chatbots, -1, 'CHATGPT · NOV 2022', '≈ 36 SEC', s.w('chatgpt') - 0.05, at(t, s.w('thirty') - 0.05, 0.25, s2));
    card(robots, SECONDS.robots, 1, 'APRIL 2026', '≈ 40 SEC', s.w('brain', 0) - 0.05, at(t, s.w('forty') - 0.08, 0.25, s2));
  }
  // the source stands on the floor below
  const cited = at(t, s.w('chatgpt') + 0.1, 0.4, s2) * (1 - s2(lin(s.r('4.19') - 0.1, s.r('4.19') + 0.2, t)));
  if (cited > 0) sourceWithSign(ctx, 'METR · TIME HORIZONS, GPT-3.5 ≈ 36 S AT 50 % · 2025', x - 26, 884, { a: cited });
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
/** The one stripe of moonlight across both ends */
const STRIPE = [[1.8, -1.25], [3.16, -1.25], [3.46, 1.25], [2.1, 1.25]];
function twoTables(ctx, t, s) {
  const view = viewAt(t, s);
  const { S, robots, chatbots } = onOneScale(ctx, t, s, view);
  // the robots' side waits in the shade until April
  const waits = 1 - at(t, s.r('4.18') - 0.15, 0.4, s2);
  if (waits > 0) {
    ctx.save();
    ctx.globalAlpha *= 0.6 * waits;
    form(ctx, [[-0.02, -0.46], [8.6, -0.46], [8.6, 0.6], [-0.02, 0.6]].map(([u, v]) => robots.spot(u, v)), '#070b2c');
    ctx.restore();
  }
  // different work, different tests: it is said between the two tables
  const words = (text, start, x) => type(ctx, text, x, 456 + 34, { size: 98, align: 'center', color: P.cream, a: at(t, start - 0.1, 0.35, s2) * (1 - s2(lin(s.r('4.21') - 0.35, s.r('4.21') - 0.05, t))) });
  if (t > s.w('different') - 0.5 && t < s.r('4.21')) {
    words('DIFFERENT WORK', s.w('different') + 0.05, 500);
    words('DIFFERENT TESTS', s.w('different', 1) + 0.02, 1420);
    form(ctx, oval([958, 458], 8), P.cream, (c) => { c.globalAlpha *= at(t, s.w('different', 1) - 0.1, 0.35, s2); });
  }
  // the clock of the moon
  const night = at(t, s.r('4.21') - 0.15, 0.7, s2);
  if (night <= 0) return;
  const follow = s2(lin(s.r('4.22') + 0.1, s.r('4.22') + 1.6, t));
  dim(ctx, night * mix(0.74, 0.42, follow), '#04061f');
  const shine = s2(lin(s.w('clock') - 0.1, s.w('stand') + 0.1, t));
  if (shine > 0 && follow < 0.99) {
    const slide = 1.5 * (1 - shine); // it wanders in from the left and stops where both numbers are
    ctx.save();
    ctx.beginPath();
    STRIPE.forEach(([u, v], i) => ctx[i ? 'lineTo' : 'moveTo'](...S.pt(u - slide, 0, v * 1.1)));
    ctx.clip();
    ctx.globalAlpha *= lin(0, 0.25, shine);
    onOneScale(ctx, t, s, view);
    const [mx, my] = S.pt(2.7 - slide, 0, 0);
    halo(ctx, mx, my, 760, '#cfe0ff', 0.5, { grain: 0.3 });
    ctx.restore();
  }
  const day = at(t, s.w('the day') - 0.08, 0.4, s2) * (1 - s2(lin(s.r('4.22') + 0.7, s.r('4.22') + 1.4, t)));
  if (day > 0) {
    const [px, py] = S.pt(2.68, 0, 0);
    type(ctx, 'THE DAY CHATGPT ARRIVED', px, py + 25, { size: 74, align: 'center', color: '#ffffff', a: day });
  }
  if (follow > 0) {
    const [px, py] = chatbots.spot(9.2, 0);
    const word = (text, dx, start) => type(ctx, text, px + dx, py + 58, { size: 176, align: 'center', color: '#f3f6ff', a: at(t, start - 0.08, 0.35, s2) });
    word('WELL PAST IT', 0, s.w('well'));
    halo(ctx, 960, robots.spot(0, -NEAR_GAP)[1], 900, '#a9bdf5', 0.42 * follow, { flat: 0.36, grain: 0.5 });
  }
}
const firstPlate = () => tableOn(above({ at: [0, 0], px: [VIEW.both.x, VIEW.both.y], k: 360, rise: 0.06 }), { at: [0, MIDDLE], length: LENGTH, width: WIDTH }).spot(PITCH / 2, -NEAR_GAP);
/** The moon comes close and is the first plate */
const moonToPlate = () => ({
  k: 'fn', lead: 0.55, dur: 1.2,
  fn(ctx, u, before, after, t) {
    flight(ctx, u, before, after, {
      a: MOONRISE(1), b: [...firstPlate(), 56], m: [900, 470, 330],
      carrier(c, [x, y, r], v) {
        const share = s2(lin(0.3, 0.6, v));
        if (share < 1) moon(c, x, y, r, { glow: (1 - share) * lin(0.2, 0.42, v) }); // the night around it has its own glow until then
        if (share <= 0) return;
        c.save();
        c.globalAlpha *= share * (1 - lin(0.86, 1, v));
        const china = matter('#5f6db4', '#a9b6ee', '#232c72', '#dfe6ff');
        part(c, oval([x, y], r, r, 0, 90), china, [x + 300, y - 800], { edge: 0.04 });
        part(c, oval([x, y], r * 0.56, r * 0.56, 0, 80), china, [x - 300, y + 800], { edge: 0.06 });
        c.restore();
      },
    });
  },
});
export { flatCard, ringsToBloom, twoTables };
export default (T, onwards) => [
  { id: '4.14', draw: secondClue, out: pageJoin((t, s) => lyingPage(t, { lift: clueLift(t, s) }), () => FIRST_PAGE) },
  { id: '4.15', draw: sameTask, out: pageJoin(() => HUNG_PAGE, (t, s) => lyingPage(t, { together: joined(t, s) })) },
  { id: '4.16', draw: nextToTheirs, out: moonToPlate },
  { id: '4.17', draw: twoTables, out: onwards },
];
