// 5.08 · The wall of the doctor's office goes on, and there it is full of valves, without an end. Every wheel is a letter, golden water runs behind all of them; only one row is violet and then dry.
// The empty ampoule flies head first along it, and its glow is the only light: whatever it passes shows its letter and sinks back into the night.
// It shoots past the one letter that hangs upside down, brakes, comes back, takes hold of the rim like a wrench and turns it the right way round.
// Measures of the wall: 1 = the radius of a wheel, [x to the right, y up, z away from us], the one wheel at [0, 0, 0].
import { art, canvas, circlePts, clamp, form, freeze, glide, H, halo, lin, memo, mix, P, prng, q4, rgba, ring, scaled, sh, trace, W } from '../../../../bausatz/index.mjs';
import { ampouleShape, ampouleToBe } from './ampoule.mjs';
import { eye } from './eye.mjs';
import { smooth } from './passage.mjs';
import { cursorPlan, dashedAmpoule, EMPTY, office, onWallNow, THERE } from './s5_cursor.mjs';
import { GOLD, VIOLET } from './s5_pipework.mjs';
import { BRASS, cruise, hump, letterWheel, once, step } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
const [ACROSS, UP] = [3.1, 2.75]; // from wheel to wheel, from row to row
const [LOW, HIGH] = [-9, 10]; // the first and the last row
const ROWS = HIGH - LOW + 1;
const FAR = 1150; // so far one sees along the wall
const STUCK = -27; // from here to the wrong wheel the water stands and turns violet
/** The one wheel in the end: its place and radius on the screen */
export const ONE_WHEEL = { x: 960, y: 520, r: 250 };
const NEAR = F / ONE_WHEEL.r;

export function valvesPlan(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.r('5.08') - 0.1);
  const fix = w('fix');
  return { a: s.r('5.08'), start: s.r('5.08') - 0.56, find: w('find'), one: w('one'), letter: w('letter'), fix, docks: fix - 0.07, turned: fix + 0.44, end: s.r('5.09') };
}

// ── where the camera is ──
const AWAY = 15.5; // so far from the wall it flies along it
const LOOKS = 1.012; // so far it looks along the wall then, in radians
const LINE = 0.35; // so high it flies above the one row
const START = -44; // here it stands before the doctor, and her office fills the picture
const PAST = 3; // so far it flies past the wrong letter
const SPARE = 110; // px that the office reaches beyond the picture
/** A point of the office, in px of the screen, as a place on the wall */
const inOffice = ([x, y]) => [START + ((x - ONE_WHEEL.x) * AWAY) / F, LINE - ((y - ONE_WHEEL.y) * AWAY) / F, 0];
/** Here the office ends, and the pipes come out of its wall */
const CORNER = inOffice([W + SPARE, 0])[0];
/** How far it has turned round from the office, after the ampoule: 0 = it looks straight at the wall, LOOKS = along it */
const turnedIn = (t, p) => LOOKS * cruise(lin(p.start + 0.2, p.start + 0.98, t), 0.42);
/** The place of the wall in the middle of the picture: it turns round, flies along the wall, by too far, and comes back, at a pace at which one can count the wheels */
function along(t, p) {
  if (t >= p.one + 0.06) return mix(PAST, 0, smooth(p.one + 0.06, p.letter + 0.2, t));
  const stands = START + AWAY * Math.tan(LOOKS); // here it would look if it only turned round
  return START + AWAY * Math.tan(turnedIn(t, p)) + (PAST - stands) * cruise(lin(p.start + 0.3, p.one + 0.06, t), 0.36, 0.26);
}
export function valvesEye(t, p) {
  const face = cruise(lin(p.one - 0.28, p.letter + 0.26, t), 0.35); // it turns towards the wall while it still brakes
  const yaw = turnedIn(t, p) * (1 - face);
  const slow = lin(p.letter + 0.2, p.end, t);
  const away = mix(AWAY, NEAR * 1.045, face) - 0.045 * NEAR * slow;
  return eye({ at: [along(t, p) - away * Math.tan(yaw), LINE * (1 - face), -away], yaw, f: F, cx: ONE_WHEEL.x, cy: ONE_WHEEL.y });
}

// ── the wheels as pictures ──
const letters = () => once('letters of the wall', () => {
  const random = prng(5080);
  return Array.from({ length: 8 }, () => Array.from({ length: ROWS }, () => 'ACGT'[Math.floor(4 * random())]));
});
const letterAt = (column, row) => letters()[((column % 8) + 8) % 8][row - LOW];
const PLATE = '#131a62';
/** Where the pipe goes into the wheel: a narrow ring of brass on both sides */
function flanges(c, x, y) {
  for (const side of [-1, 1]) {
    form(c, (q) => q.roundRect(x + side * 111 - 8, y - 45, 16, 90, 5), BRASS[0]);
    form(c, (q) => q.rect(x + side * 111 - 8, y - 38, 16, 13), BRASS[1]);
    form(c, (q) => q.roundRect(x + side * 111 - 8, y + 16, 16, 29, 5), BRASS[2]);
  }
}
function valve(c, x, y, letter) {
  flanges(c, x, y);
  letterWheel(c, x, y, 100, letter, 0, { plate: PLATE });
}
const one = (letter, density) => art(`valve ${letter} ${density}`, 310, 260, (c) => valve(c, 155, 130, letter), density);
/** Twenty wheels in one picture. They are put together from finished ones: painted one by one, each of them holds 30 MB until the frame is done, and sixteen strips in one frame were 10 GB */
const strip = (variant, density) => art(`strip of valves ${variant} ${density}`, 310, ROWS * UP * 100, (c) => {
  for (let row = LOW; row <= HIGH; row++) c.drawImage(one(letterAt(variant, row), density), 0, (HIGH - row + 0.5) * UP * 100 - 130, 310, 260);
}, density);

/** Everything on the wall sinks into the night, the farther it is from (x, y) on the screen. much 0..1 */
function nightAround(ctx, [x, y, much]) {
  if (much <= 0) return;
  const dark = ctx.createRadialGradient(x, y, 120, x, y, 1080);
  for (const [at, a] of [[0, 0], [0.12, 0.12], [0.3, 0.46], [0.52, 0.7], [0.78, 0.82], [1, 0.86]]) dark.addColorStop(at, rgba('#070b34', a * much));
  ctx.fillStyle = dark;
  ctx.fillRect(-60, -60, W + 120, H + 120);
}
/**
 * The wall. full = how far the golden water has come behind the wrong wheel, stuck = from where to the wheel the water stands violet,
 * clean 0..1 = the violet light has gone again, wheel = [turn, lit, ill] of the one · begin = here it begins · light = [x, y, much]: only there on the screen it is lit, and round it is night
 */
export function wallOfValves(ctx, see, t, { full = 0, stuck = STUCK, clean = 0, wheel = [Math.PI, 0, 1], live = true, begin = -1e9, light = [0, 0, 0] } = {}) {
  const [cos, sin] = [Math.cos(see.yaw), Math.sin(see.yaw)];
  const away = -see.at[2];
  const nearest = sin > 0.02 ? (0.9 - away * cos) / sin : -1e9; // what lies farther to the left is behind the camera
  const from = Math.max(begin, see.at[0] + Math.max(nearest, -40));
  const to = see.at[0] + (sin > 0.02 ? FAR : 44);
  const [top, foot] = [(HIGH + 0.75) * UP, (LOW - 0.75) * UP];
  // where the wall ends: a dark hall, its floor mirrors the gold
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), '#070b34');
  const quad = (c, x0, x1, y0, y1) => {
    if (x1 <= x0) return;
    trace(c, [see([x0, y1, 0]), see([x1, y1, 0]), see([x1, y0, 0]), see([x0, y0, 0])]);
  };
  const vanish = [see.at[0] + FAR, 0, 0];
  const [vx, vy] = see(vanish);
  form(ctx, (c) => quad(c, from, to, foot, top), '#1a226e');
  // seams in the wall between the rows, and the shadow of every pipe
  const all = Array.from({ length: ROWS }, (_, i) => LOW + i);
  const bands = (rows, x0, x1, y0, y1, colour) => form(ctx, (c) => rows.forEach((row) => quad(c, x0, x1, row * UP + y0, row * UP + y1)), colour);
  bands(all, from, to, UP / 2 - 0.03, UP / 2 + 0.03, '#0f1550');
  bands(all, from, to, -0.92, -0.28, rgba('#060a38', 0.55));
  bands(all, from, to, -0.36, 0.36, '#2a36a0');
  bands(all, from, to, -0.3, 0.3, '#0a1048');
  const others = all.filter((row) => row !== 0);
  const water = (rows, x0, x1, tones) => {
    if (x1 <= x0) return;
    bands(rows, x0, x1, -0.28, 0.28, tones[0]);
    bands(rows, x0, x1, -0.28, -0.1, tones[2]);
    bands(rows, x0, x1, 0.05, 0.15, tones[1]);
  };
  water(others, from, to, GOLD);
  water([0], from, Math.min(to, Math.max(from, stuck)), GOLD);
  water([0], Math.max(from, stuck), 0, VIOLET);
  if (full > 0) water([0], Math.max(from, 0), Math.min(to, full), GOLD);
  // light that runs along in the water
  const run = t * 7;
  form(ctx, (c) => {
    for (const row of all) {
      for (let i = 0; i < 26; i++) {
        const cell = Math.floor(from / 5.3) + i;
        const x = cell * 5.3 + ((run + row * 2.17) % 5.3);
        if (x <= from || x >= Math.min(to, from + 140)) continue;
        const tip = x + 1.5 + ((((row * 7 + cell * 3) % 5) + 5) % 5) * 0.2;
        const gold = row !== 0 ? 1e9 : x >= 0 ? full : stuck < -0.05 ? stuck : 1e9; // in the one row only as far as the gold has come
        quad(c, x, Math.min(tip, gold), row * UP - 0.02 + 0.05 * (row & 1), row * UP + 0.045 + 0.05 * (row & 1));
      }
    }
  }, '#fffbe2');
  // the violet lights up the wall round it
  if (clean < 1) for (const [x, size, a] of [[-20, 3.4, 0.5], [-14.5, 3.6, 0.6], [-9, 4, 0.7], [-3.6, 4.6, 0.85]]) {
    const [sx, sy, k, deep] = see([x, 0, 0]);
    if (deep > 1) halo(ctx, sx, sy, size * k, '#7a35e0', a * (1 - clean), { grain: 0.25 });
  }
  // the wheels, from the far end to us
  const [first, last] = [Math.ceil((from + 1.2) / ACROSS), Math.floor(to / ACROSS)];
  for (let column = last; column >= first; column--) {
    const x = column * ACROSS;
    const [sx, sy, k, deep] = see([x, 0, 0]);
    if (deep < 1.6 || sx < -k * 2 - 60 || sx > W + 60 + k * 2) continue;
    const [ax, ay] = see([x + 0.5, 0, 0]);
    const [bx, by] = see([x - 0.5, 0, 0]);
    const wide = [(ax - bx) / 100, (ay - by) / 100];
    if (k < 1.4 && column % 2) continue;
    ctx.save();
    ctx.transform(wide[0], wide[1], 0, k / 100, sx, sy);
    if (k < 42) {
      const picture = strip(((column % 8) + 8) % 8, k < 12 ? 0.13 : 0.45);
      ctx.drawImage(picture, -155, -(HIGH + 0.5) * UP * 100, 310, ROWS * UP * 100);
    } else {
      const reach = [Math.floor(((sy - H - 60) / k) / UP - 0.6), Math.ceil(((sy + 60) / k) / UP + 0.6)];
      for (let row = Math.max(LOW, reach[0]); row <= Math.min(HIGH, reach[1]); row++) {
        if (column === 0 && row === 0) continue;
        ctx.drawImage(one(letterAt(column, row), k < 110 ? 1.1 : 2.6), -155, -row * UP * 100 - 130, 310, 260);
      }
    }
    ctx.restore();
  }
  // the one wheel stands in its own row
  const [sx, sy, k, deep] = see([0, 0, 0]);
  if (live && deep > 1.6 && sx > -400 && sx < W + 400) {
    const [ax] = see([0.5, 0, 0]);
    const [bx] = see([-0.5, 0, 0]);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale((ax - bx) / k, 1);
    scaled(ctx, 0, 0, k / 100, (c) => flanges(c, 0, 0));
    letterWheel(ctx, 0, 0, k, 'A', wheel[0], { lit: wheel[1], ill: wheel[2], plate: PLATE });
    ctx.restore();
  }
  nightAround(ctx, light);
  if (sin > 0.02) { // far away everything becomes one golden light
    halo(ctx, vx, vy, 620, '#d9793a', 0.5 * clamp(sin * 1.3), { grain: 0.25 });
    halo(ctx, vx, vy, 260, '#ffd889', 0.95 * clamp(sin * 1.3), { grain: 0 });
  }
}

// ── the ampoule ──
const [DOCK, SIZE] = [-150 * (Math.PI / 180), 352];
/** How far it has turned the wheel, 0..1 with a little too much */
const wrench = (t, p) => q4(lin(p.docks + 0.1, p.turned, t)) + 0.05 * ring(t - p.turned + 0.05, 2.6, 6);
/** Where it is on the screen: { x, y, h, turn, slim } · slim = how much it is foreshortened along its axis · p.from = [x, y, scale] of the outline it starts from. It leans back, tips over and is off to the right; only then the camera catches up with it */
export function flying(t, p) {
  const since = t - p.start;
  const [fromX, fromY, large] = p.from ?? [THERE.x, THERE.y, 1];
  const launch = smooth(0.14, 0.94, since);
  const brake = smooth(p.one - 0.2, p.one + 0.04, t) * (1 - smooth(p.one + 0.06, p.letter - 0.06, t));
  const come = q4(lin(p.one + 0.08, p.letter + 0.12, t));
  const grip = q4(lin(p.docks - 0.14, p.docks, t));
  const angle = DOCK + Math.PI * wrench(t, p);
  const wheel = see0(t, p);
  const rho = wheel.r * 0.8 + SIZE / 2 + 74 * (1 - grip) + 7 * Math.sin((t - p.letter) * 5) * (1 - grip);
  const held = [wheel.x + rho * Math.cos(angle), wheel.y + rho * Math.sin(angle)];
  const fly = [
    glide(since, [[0, fromX], [0.15, fromX - 16], [0.36, fromX + 116], [0.52, fromX + 20], [0.82, 930], [1.04, 850]]) + 10 * launch * Math.sin(t * 3.1) + 150 * brake,
    glide(since, [[0, fromY], [0.36, 436], [0.82, 376], [1.04, 372]]) + 9 * launch * Math.sin(t * 4.3) - 20 * brake,
  ];
  const way = [mix(fly[0], held[0], come), mix(fly[1], held[1], come) - 60 * Math.sin(Math.PI * come)];
  const turnFly = 1.5 * smooth(0.13, 0.54, since) - 0.17 * hump(since, 0, 0.36) - 0.62 * brake + 0.03 * launch * Math.sin(t * 5);
  const turnHeld = angle - DOCK + (120 * Math.PI) / 180;
  const size = glide(since, [[0, Math.log(THERE.h * large)], [0.15, Math.log(THERE.h * large)], [1, Math.log(430)]]);
  return { x: way[0], y: way[1], h: Math.exp(mix(size, Math.log(SIZE), come)), turn: mix(turnFly, turnHeld, come), slim: 1, dark: smooth(0.1, 0.5, since), come };
}
/** What it lights up on the wall, [x, y, much]: while it searches, what lies ahead of it and the violet row below; then the one wheel. When it has found it, the night round it lifts */
function itsLight(t, p, see, now) {
  const [x, y] = see([0, 0, 0]);
  const much = clamp(turnedIn(t, p) / LOOKS) * (1 - smooth(p.letter + 0.02, p.docks, t));
  return [mix(now.x + 90, x, now.come), mix(now.y + 70, y, now.come), much];
}
function see0(t, p) {
  const [x, y, r] = valvesEye(t, p)([0, 0, 0]);
  return { x, y, r };
}
/** The empty ampoule before the bright wall: the night inside its outline makes it readable */
export function emptyAmpoule(ctx, { x, y, h, turn, slim = 1, dark = 1 }, t, light = 0) {
  halo(ctx, x, y, 1.05 * h, '#8f9aff', 0.6 * dark, { grain: 0.25 });
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(1, slim);
  if (dark > 0) form(ctx, (c) => ampouleShape(c, 0, 0, h, { more: 0.022 * h }), rgba('#0d1560', 0.8 * dark));
  if (light > 0) ampouleToBe(ctx, 0, 0, h, t, { drawn: 1, light, tone: EMPTY });
  dashedAmpoule(ctx, h, { thick: mix(1, 1.75, dark), tone: step(EMPTY, '#eef0ff', dark, 8) });
  ctx.restore();
}
/** How the row of the wrong wheel looks */
export function waterAt(t, p) {
  const since = t - (p.turned - 0.1);
  const stuck = glide(since, [[0, STUCK], [0.12, -9], [0.2, -3.6], [0.26, -2.2], [0.42, -0.95], [0.5, 0]]); // the piece of pipe before the wheel is big in the picture: there the front takes its time
  return { full: since > 0 ? 1 + 74 * since ** 1.4 : 0, stuck, clean: smooth(p.turned - 0.1, p.turned + 0.4, t), wheel: [Math.PI * (1 + wrench(t, p)), smooth(p.turned - 0.08, p.turned + 0.12, t), 1 - smooth(p.turned - 0.16, p.turned + 0.04, t)] };
}
/** see = another camera: 5.09 draws back from the same wall · now = the ampoule, if it still comes from the office · begin = where the wall begins */
export function valvesWorld(ctx, t, p, { ampoule = true, see = valvesEye(t, p), now = flying(t, p), begin } = {}) {
  const water = waterAt(t, p);
  wallOfValves(ctx, see, t, { ...water, begin, light: itsLight(t, p, see, now) });
  const [wx, wy, wr] = see([0, 0, 0]);
  const place = { x: wx, y: wy, r: wr };
  const click = t - p.turned + 0.04;
  if (click > 0) { // the water shoots through
    halo(ctx, place.x + 0.6 * place.r, place.y, 3.4 * place.r, P.amber, 0.75 * smooth(0, 0.1, click) * (1 - 0.5 * smooth(0.2, 0.8, click)), { grain: 0.3 });
    const random = prng(5081);
    for (let i = 0; i < 22; i++) {
      const [angle, speed, size] = [random() * TURN, 260 + 520 * random(), 3 + 6 * random()];
      const life = click / (0.4 + 0.3 * random());
      if (life >= 1) continue;
      const far = place.r * 0.98 + speed * click * (1 - 0.4 * life);
      form(ctx, circlePts(place.x + far * Math.cos(angle), place.y + far * Math.sin(angle) + 520 * click * click, size * (1 - life), 12), P.g1);
    }
  }
  if (ampoule) emptyAmpoule(ctx, now, t);
}
export function valves(ctx, t, s) {
  valvesWorld(ctx, t, valvesPlan(s));
}

// ── 5.07 → 5.08: the ampoule tips over and is off along the wall, and the camera turns round after it ──
/** The office on its wall, for a camera that turns round: the finished picture in narrow upright strips, each as high as its place on the wall is seen */
function officeOnTheWall(ctx, see, picture) {
  const [sheet, c] = memo('sheet for the office on its wall', () => canvas(W + 2 * SPARE, H + 2 * SPARE));
  c.reset();
  c.translate(SPARE, SPARE);
  picture(c);
  freeze(sheet); // once for all strips
  const wide = 4;
  for (let x = -SPARE; x < W + SPARE; x += wide) {
    const [left, , , near] = see(inOffice([x, 0]));
    const [right, , , far] = see(inOffice([x + wide, 0]));
    if (Math.min(near, far) < 1 || right < 0 || left > W) continue;
    const [top, foot] = [-SPARE, H + SPARE].map((y) => see(inOffice([x + wide / 2, y]))[1]);
    ctx.drawImage(sheet, x + SPARE, 0, wide, H + 2 * SPARE, left, top, right - left + 0.7, foot - top);
  }
}
/** The end of the office: a post, on which the gold of the pipes shines */
function corner(ctx, see) {
  const [x0, x1, z] = [CORNER - 0.3, CORNER + 0.24, -0.45];
  if (see([x0, 0, z])[3] < 1.2) return;
  const face = (...points) => points.map((point) => see(point).slice(0, 2));
  form(ctx, face([x0, 14, z], [x0, 14, 0], [x0, -14, 0], [x0, -14, z]), '#0d1347');
  const front = face([x0, 14, z], [x1, 14, z], [x1, -14, z], [x0, -14, z]);
  form(ctx, front, '#2b3494', sh(front[1][0] + 3, 0, front[0][0], 0, '#ffcf8a', 0.9));
}
export const ampouleFliesOff = {
  k: 'fn', lead: 0.56, dur: 1.06,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = valvesPlan(s);
    const mail = cursorPlan(s);
    const now = flying(t, { ...p, from: onWallNow([THERE.x, THERE.y], p.start, mail) }); // it starts exactly where it hung on the wall
    const see = valvesEye(t, p);
    const room = (c) => office(c, t, mail, { shine: 0, bar: 0, s, bare: true });
    if (see.yaw <= 0) room(ctx);
    else {
      valvesWorld(ctx, t, p, { ampoule: false, see, now, begin: CORNER });
      officeOnTheWall(ctx, see, room);
      corner(ctx, see);
    }
    emptyAmpoule(ctx, now, t);
    return undefined;
  },
};
