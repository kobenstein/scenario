// 5.09 to 5.11 · One place, one way of the camera. The rim of the valve becomes a year; the camera draws back, and one gate after the other passes it, until almost ten years stand between us and the medicine.
// Then they fall like dominoes. Half a year is left standing. In it the empty ampoule fills with light, and that light shows what has been standing behind it in the dark: the switch of the FDA.
// The half ring is the way of its blade. Seven lamps on it, one for every day, then copper meets copper.
import { circlePts, clamp, form, glide, halo, lin, mix, P, prng, q4, rgba, ring, s2, type, W, words } from '../../../../bausatz/index.mjs';
import { ampoule } from './ampoule.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { hoop, sector, yearRing } from './ring.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { F, field, HEART, lampRows, mirrored, onTheHinge, RUNWAY, SIDEWAYS, streak, SWITCH } from './s5_night.mjs';
import { ringGlow, withoutNo } from './s5_teile.mjs';
import { emptyAmpoule, flying, ONE_WHEEL, valvesEye, valvesPlan, valvesWorld } from './s5_valves.mjs';
import { lever } from './switch.mjs';

const TURN = 2 * Math.PI;
const R = 1.9; // metres, the radius of a year
const PX = F * R; // so many px is its radius from one metre away
const MIDDLE = [1240, 500]; // where the years stand on the screen
/** The radius of the nine years when all of them are there, from the first to the last */
const NINE = [92, 133, 162, 198, 242, 296, 364, 462, 610];
const BACK = PX / NINE[0]; // how far away the camera is then
/** How far in front of the first year each of the others stands */
const BEFORE = NINE.map((r) => BACK - PX / r);
/** The third year and all after it grow out of the one before, as rings grow in a tree: seconds from “better” until each of them is there */
const THERE_AT = [0, 0, -0.42, 0.02, 0.44, 0.68, 0.92, 1.18, 1.46];
const GROWS = 0.42; // s
const WIDEST = 636; // px. So none of them ever runs over the words on the left
/** Metres in front of the first year where every year stands now, those that have not begun are missing */
function yearsNow(t, p, away) {
  const places = [0, BEFORE[1]];
  for (let j = 2; j < NINE.length; j++) {
    const u = lin(p.better + THERE_AT[j] - GROWS, p.better + THERE_AT[j], t);
    if (u <= 0) break;
    places.push(mix(places[j - 1], Math.max(places[j - 1], Math.min(BEFORE[j], away - PX / WIDEST)), u >= 1 ? 1 : 1 - (1 - u) ** 2.6));
  }
  return places;
}

export function decadePlan(s) {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.1);
  const a = s.r('5.09');
  return {
    a, start: a - 0.35, usually: w('usually', '5.09'), better: w('better', '5.09'), decade: w('decade', '5.09'), falls: s.r('5.10') - 0.24,
    half: w('Half', '5.10'), year: w('year', '5.10'), later: w('later', '5.10'), ready: w('ready', '5.10'),
    fda: w('FDA', '5.11'), same: w('same', '5.11'), said: w('said', '5.11'), yes: w('yes', '5.11'), inn: w('in a', '5.11'), week: w('week', '5.11'), lands: s.r('5.12'),
  };
}
const valvesOf = (s) => valvesPlan(timesOf(s, '5.08', '5.09'));

// ── the way of the camera ──
/** Metres between the camera and the first year */
function awayAt(t, p, first) {
  if (t < p.later + 0.9) return glide(t, [[p.start, first], [p.start + 0.32, first + 0.5], [p.a + 0.72, 15.6], [p.usually + 0.45, 19.2], [p.better + 0.4, 23.8], [p.decade - 0.05, 27.6], [p.decade + 0.55, 30.6], [p.falls + 0.06, BACK], [p.half + 0.14, 29.6], [p.year + 0.12, 22], [p.later + 0.18, 11.4], [p.later + 0.5, 8.5], [p.later + 0.9, 7.98]]);
  return 7.98 - 0.12 * (t - p.later - 0.9);
}
/** 0 = we look along the years … 1 = we stand before the switch */
const roundIt = (t, p) => q4(lin(p.fda - 0.5, p.same + 0.08, t));
/** Before the switch */
export function switchPose(t, p) {
  const slow = t - p.same;
  return { yaw: 0.37 + 0.012 * slow, pitch: 0.13, away: 6.5 - 0.11 * slow, x: 1330, y: 606 };
}
export function decadeEye(t, p, first) {
  const share = roundIt(t, p);
  const [x, y] = [mix(ONE_WHEEL.x, MIDDLE[0], s2(lin(p.start, p.start + 1.35, t))), mix(ONE_WHEEL.y, MIDDLE[1], s2(lin(p.start, p.start + 1.35, t)))];
  const from = { yaw: SIDEWAYS, pitch: 0, away: awayAt(t, p, first), x, y };
  if (share <= 0) return onTheHinge(from);
  const to = switchPose(t, p);
  return onTheHinge(Object.fromEntries(Object.keys(from).map((key) => [key, mix(from[key], to[key], share)])));
}

// ── the years ──
/** How far year j has fallen, 0 = it stands, 1 = it lies on the ground. The first one that falls is the one next to us, and it takes the next one with it */
const fallen = (t, p, j) => {
  const u = lin(p.falls + 0.062 * (8 - j), p.falls + 0.062 * (8 - j) + 0.44, t);
  return u >= 1 ? 1 : u ** 2.3;
};
/** One year as a gate, seen from straight in front. d = metres from the camera, down = how far it has fallen away from us, part = [from, to] of its circle in turns */
function gate(ctx, [x, y], d, t, { down = 0, marks = 1, glow = 0.5, part = null, a = 1, wet = 1 } = {}) {
  if (d < 0.5 || d > 60) return;
  const angle = down * 1.53;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const foot = y + (F * R) / d;
  if (foot > 2.6 * 1080 && down === 0 && (F * R) / d > 2700) return;
  const top = y + (F * (R - 2 * R * cos)) / (d + 2 * R * sin);
  const r = (F * R) / (d + R * sin);
  const squash = Math.max(0.02, (foot - top) / 2 / r);
  const middle = (foot + top) / 2;
  const dark = 0.8 * smooth(230, 1050, (F * R) / d); // what stands close to us has the light behind it
  const draw = (c) => {
    c.save();
    c.translate(x, middle);
    c.scale(1, squash);
    if (part) { c.scale(r / 500, r / 500); sector(c, ...part); c.scale(500 / r, 500 / r); }
    yearRing(c, 0, 0, r, { marks: marks * (1 - 0.5 * down), glow: 0 });
    if (dark > 0.02) {
      form(c, hoop(0, 0, r * 1.002, r * 0.846), rgba('#1a1040', dark));
      form(c, hoop(0, 0, r * 0.866, r * 0.846), rgba('#ffdf9c', 0.9 * Math.min(1, 1.4 * dark))); // only its inner edge still catches the light
    }
    c.restore();
  };
  ctx.save();
  ctx.globalAlpha *= a;
  if (glow > 0 && r < 900) halo(ctx, x, middle, 1.5 * r, '#ff9d45', glow * 0.34 * (1 - dark), { flat: squash, grain: 0.3 });
  if (r < 760 && down < 0.5) mirrored(ctx, y + (F * HEART[1]) / d, 0.2 * wet * (1 - 2 * down), draw);
  draw(ctx);
  ctx.restore();
}
/** The half year that is left, in true perspective: it becomes the way of the blade. months 0..1 = what is written on it */
function halfRing(ctx, see, { months = 1, a = 1 } = {}) {
  const plane = (px, py) => see(SWITCH.put([0.2 - (px / 500) * R, HEART[1] - (py / 500) * R, -0.72])); // one unit of the ring = R / 500
  const pieces = 26;
  ctx.save();
  ctx.globalAlpha *= a;
  for (let i = 0; i < pieces; i++) {
    const [from, to] = [0.5 + (0.5 * i) / pieces, 0.5 + (0.5 * (i + 1)) / pieces];
    const middle = ((from + to) / 2 - 0.25) * TURN;
    const [ux, uy] = [462 * Math.cos(middle), 462 * Math.sin(middle)];
    const s0 = plane(ux, uy);
    if (s0[3] < 0.4) continue;
    const [sx, sy] = [plane(ux + 1, uy), plane(ux, uy + 1)];
    ctx.save();
    ctx.transform(sx[0] - s0[0], sx[1] - s0[1], sy[0] - s0[0], sy[1] - s0[1], s0[0], s0[1]);
    ctx.translate(-ux, -uy);
    ctx.beginPath();
    const [a0, a1] = [(from - 0.25) * TURN - (i ? 0.006 : 0), (to - 0.25) * TURN + (i < pieces - 1 ? 0.006 : 0)];
    ctx.arc(0, 0, 504, a0, a1);
    ctx.arc(0, 0, 420, a1, a0, true);
    ctx.closePath();
    ctx.clip();
    yearRing(ctx, 0, 0, 500, { glow: 0, marks: months });
    ctx.restore();
  }
  ctx.restore();
}

// ── seven days ──
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const dayAngle = (i) => (13 + i * 11.2) * (Math.PI / 180);
const lampOn = (t, p, i) => s2(lin(0, 0.14, t - (p.same - 0.72 + i * 0.3)));
function sevenLamps(ctx, see, t, p) {
  const there = smooth(p.fda + 0.1, p.fda + 0.7, t);
  if (there <= 0) return;
  DAYS.forEach((day, i) => {
    const angle = dayAngle(i);
    const [x, y, k] = see(SWITCH.put([0.2 + Math.cos(angle) * R * 0.925, HEART[1] + Math.sin(angle) * R * 0.925, -0.72 + 0.03]));
    const [side] = see(SWITCH.put([0.2 + Math.cos(angle) * R * 0.925 + 0.1, HEART[1] + Math.sin(angle) * R * 0.925, -0.72 + 0.03]));
    const on = lampOn(t, p, i);
    const slim = Math.min(1, Math.abs(side - x) / (0.1 * k) + 0.12);
    const r = 0.15 * k * there * (1 + 0.16 * Math.exp(-((t - (p.same - 0.72 + i * 0.3) - 0.1) ** 2) / 0.008) * on);
    if (on > 0) halo(ctx, x, y, 4.2 * r, P.amber, 0.72 * on, { grain: 0.2 });
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(slim, 1);
    form(ctx, circlePts(0, 0, 1.18 * r, 40), '#7a4524');
    form(ctx, circlePts(0, 0, r, 40), on > 0.5 ? '#ffd97e' : '#39306f', on > 0 && ((c) => form(c, circlePts(0, 0, r, 40), rgba('#fff3c4', 0.95 * on))));
    type(ctx, day, 0, 0.36 * r, { size: r * 1.05, font: 'sans', weight: 800, align: 'center', color: on > 0.5 ? '#5a3413' : '#9a90d8' });
    ctx.restore();
  });
}

// ── the blade ──
/** −1 … 1. It hangs level, draws back a little and strikes */
export function bladeAt(t, p) {
  const hit = p.yes + 0.02;
  if (t < hit - 0.32) return 0.012 * Math.sin(t * 2.2);
  if (t < hit - 0.13) return -0.075 * s2(lin(hit - 0.32, hit - 0.13, t));
  if (t < hit) return mix(-0.075, 1, lin(hit - 0.13, hit, t) ** 1.7);
  return 1 - 0.05 * Math.abs(ring(t - hit, 5.5, 12));
}
const sparksOf = (seed, count) => { const random = prng(seed); return Array.from({ length: count }, () => ({ angle: -Math.PI / 2 + 2.9 * (random() - 0.5), speed: 220 + 760 * random() ** 1.4, life: 0.42 + 0.75 * random(), size: 2.2 + 4.2 * random(), white: random() < 0.4 })); };
/** Sparks from (x, y) since `u` seconds */
export function sparks(ctx, x, y, u, size, { seed = 511, count = 90 } = {}) {
  if (u <= 0 || u > 1.4) return;
  for (const { angle, speed, life, size: thick, white } of sparksOf(seed, count)) {
    const age = u / life;
    if (age >= 1) continue;
    const at = (v) => { const go = speed * size * (v - 0.42 * v * v); return [x + go * Math.cos(angle), y + go * Math.sin(angle) + 980 * size * v * v]; };
    const [head, tail] = [at(u), at(Math.max(0, u - 0.045))];
    ctx.strokeStyle = white ? '#fffbe2' : P.g2;
    ctx.lineWidth = thick * size * (1 - age ** 2);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(...tail);
    ctx.lineTo(...head);
    ctx.stroke();
  }
}

// ── the medicine ──
/** Where it stands in front of the switch, on the wet ground */
const WAITS = [-3.2, 0, 4.1];
const TALL = 1.5;
/** After the yes it flies along the runway and lights the golden lamps: its place, and how far it has come. In the end it meets the plane, and its light is the light of the plane */
export function medicineFlies(t, p) {
  const go = t - p.yes - 0.42;
  if (go <= 0) return { at: [WAITS[0], TALL / 2 + 0.03, WAITS[2]], z: -99, go: 0 };
  const run = 5.2 * go ** 1.5 + 60 * Math.max(0, go - 0.42) ** 2.1;
  const aside = smooth(0, 0.7, go);
  const far = clamp(run / 160);
  return { at: [mix(mix(WAITS[0], -5, aside), RUNWAY.x, far ** 1.4), TALL / 2 + 0.03 + 0.62 * smooth(0, 0.6, go) + 13 * far ** 1.7, WAITS[2] + run], z: WAITS[2] + run, go };
}
function medicine(ctx, see, t, p, first) {
  const full = smooth(p.year + 0.28, p.ready + 0.02, t);
  const share = roundIt(t, p);
  const { at, go } = medicineFlies(t, p);
  const place = see(at);
  const inRing = see(HEART);
  const r1 = (R * F) / awayAt(t, p, first);
  const [x, y] = [mix(inRing[0], place[0], share), mix(inRing[1], place[1], share) + 60 * Math.sin(Math.PI * share)];
  const h = Math.exp(mix(Math.log(1.2 * r1), Math.log(1.13 * TALL * place[2] * 0.9), share));
  const lean = -0.1 * Math.sin(Math.PI * share) + 1.25 * smooth(0.05, 0.5, go);
  if (place[3] < 0.6 && share > 0.5) return;
  if (share > 0.4 && go < 1.2) {
    const [, foot] = see([at[0], 0, at[2]]);
    const near = lin(0.4, 1, share) * (1 - smooth(0.1, 0.8, go));
    halo(ctx, x, foot + 6, 2.2 * h, '#ffa94e', 0.6 * near, { flat: 0.24, grain: 0.35 });
    mirrored(ctx, foot, 0.34 * near, (c) => ampoule(c, x, y, h, t, { shine: 0.3, turn: lean }), { from: foot });
  }
  const real = smooth(p.ready - 0.02, p.ready + 0.3, t); // the light that rises in it turns the drawing into glass
  if (real < 1) { // the drawing with its cool shine goes while the glass comes, not in one frame at the end
    ctx.save();
    ctx.globalAlpha *= 1 - smooth(0.45, 1, real);
    emptyAmpoule(ctx, { x, y, h, turn: 0, dark: mix(0.75, 1, lin(200, 400, h)) }, t, full);
    ctx.restore();
  }
  if (real > 0) {
    const breath = 0.9 + 0.1 * Math.sin(t * 2.6);
    halo(ctx, x, y, 2.3 * h, '#e8805a', 0.36 * real * breath, { grain: 0.3 });
    halo(ctx, x, y, 1.15 * h, '#ffb350', 0.7 * real * breath, { grain: 0 });
    ctx.save();
    if (real < 1) {
      ctx.beginPath();
      ctx.rect(x - 0.6 * h, y + 0.6 * h - 1.25 * h * real, 1.2 * h, 1.3 * h);
      ctx.clip();
    }
    if (go < 1.5 && h > 4) ampoule(ctx, x, y, h, t, { turn: lean, shine: 0 });
    ctx.restore();
    if (real < 1) halo(ctx, x, y + 0.6 * h - 1.25 * h * real, 0.7 * h, '#fff6d0', 0.9 * Math.sin(Math.PI * real), { flat: 0.3, grain: 0 });
  }
  if (go > 0.1) { // from far away it is only a light
    const gone = 1 - smooth(1.85, 2.15, go);
    const size = Math.max(24, 0.9 * h);
    halo(ctx, x, y, 2.6 * size, '#ffb350', 0.8 * gone * smooth(0.1, 0.7, go), { grain: 0.1 });
    halo(ctx, x, y, 0.9 * size, '#fff6d8', 0.98 * gone * smooth(0.5, 1.1, go), { grain: 0 });
    streak(ctx, see, at, 0.7, '#ffb350', 0.6 * gone * smooth(0.1, 0.7, go));
  }
}

// ── the type ──
/** Words that sink back under their line. gone 0..1 */
export function sinking(ctx, gone, y, size, draw) {
  if (gone >= 1) return;
  ctx.save();
  if (gone > 0) {
    ctx.beginPath();
    ctx.rect(-60, y - 1.02 * size, W + 120, 1.05 * size); // capitals only, so the cut is at the foot of the letters and never reaches the line below
    ctx.clip();
    ctx.translate(0, 0.9 * size * gone * gone);
  }
  draw(ctx);
  ctx.restore();
}
function text(ctx, t, p) {
  const down = (late) => lin(p.falls + 0.02 + late, p.falls + 0.2 + late, t);
  if (t < p.falls + 0.4) {
    sinking(ctx, down(0), 208, 62, (c) => words(c, t, [{ w: 'USUALLY:', t: p.usually }], 92, 208, { size: 62, font: 'sans', weight: 600, sp: 6, color: P.g2 }));
    sinking(ctx, down(0.03), 330, 124, (c) => words(c, t, [{ w: 'MOST', t: p.better - 0.02 }, { w: 'OF', t: p.better + 0.2 }], 86, 330, { size: 124 }));
    sinking(ctx, down(0.06), 452, 124, (c) => words(c, t, [{ w: 'A', t: p.decade - 0.12 }, { w: 'DECADE', t: p.decade }], 86, 452, { size: 124 }));
  }
  const away = (late) => lin(p.fda - 0.42 + late, p.fda - 0.2 + late, t);
  sinking(ctx, away(0), 270, 176, (c) => words(c, t, [{ w: 'HALF', t: p.half + 0.12 }], 86, 270, { size: 176 }));
  sinking(ctx, away(0.05), 440, 176, (c) => words(c, t, [{ w: 'A', t: p.year - 0.02 }, { w: 'YEAR', t: p.year + 0.04 }], 86, 440, { size: 176 }));
  const leaves = (late) => lin(p.lands - 0.18 + late, p.lands + 0.06 + late, t);
  sinking(ctx, leaves(0), 330, 280, (c) => words(c, t, [{ w: 'FDA', t: p.fda }], 104, 330, { size: 280 }));
  sinking(ctx, leaves(0.05), 462, 112, (c) => words(c, t, [{ w: 'IN', t: p.inn }, { w: 'A', t: p.inn + 0.12 }, { w: 'WEEK', t: p.week + 0.02 }], 112, 462, { size: 112, color: P.g2 }));
}

// ── the picture ──
/** The switch with its half ring, its seven lamps and what is mirrored in the wet ground */
export function theSwitch(ctx, see, t, p, { lamps = true, months = 0, arc = 1 } = {}) {
  const angle = bladeAt(t, p);
  const lit = smooth(p.yes - 0.02, p.yes + 0.14, t);
  const { at } = see;
  const upside = (point) => see([point[0], -point[1], point[2]]);
  Object.assign(upside, { at: [at[0], -at[1], at[2]], yaw: see.yaw, pitch: -see.pitch, roll: see.roll, f: see.f, near: see.near });
  const line = see([0, 0, 0])[1];
  if (line < 1140) {
    ctx.save();
    ctx.globalAlpha *= 0.26;
    withoutNo(ctx, () => lever(ctx, upside, SWITCH, { angle, yes: lit, date: 1, dateText: ['FOR', 'KJ'], t }));
    ctx.restore();
  }
  lever(ctx, see, SWITCH, { angle, yes: lit, date: 1, dateText: ['FOR', 'KJ'], t, between: (c) => { if (arc > 0) halfRing(c, see, { months, a: arc }); } });
  if (lamps) sevenLamps(ctx, see, t, p);
}
/** Everything from 5.09 to 5.11. see = another camera, for the way into 5.12 · among = what is on the runway there, see lampRows() */
export function decadeWorld(ctx, t, s, { see: other = null, type: withType = true, among = [] } = {}) {
  const p = decadePlan(s);
  const v = valvesOf(s);
  const [, , rim] = valvesEye(p.start, v)([0, 0, 0]);
  const first = PX / rim; // so far away the wheel of 5.08 is as large as a year
  const see = other ?? decadeEye(t, p, first);
  const away = awayAt(t, p, first);
  const [x, y] = see(HEART);
  const round = roundIt(t, p);
  const { z: lightAt } = medicineFlies(t, p);
  const warm = Math.max(0.7 * smooth(p.a, p.decade, t) * (1 - smooth(p.falls, p.later, t)), smooth(p.later, p.ready + 0.2, t));
  field(ctx, see, t, { warm });
  const machines = smooth(p.fda - 0.35, p.fda + 0.5, t); // when we turn towards the runway, the row of the machines is already lit
  const known = smooth(p.ready + 0.06, p.fda - 0.05, t); // the light of the medicine reaches the switch
  const months = 1 - smooth(p.fda - 0.2, p.fda + 0.25, t);
  const board = [0, (c) => theSwitch(c, see, t, p, { months })]; // it stands beside the lamps, so what comes along the runway passes in front of it or behind it
  if (round > 0) lampRows(ctx, see, { cyan: () => machines, gold: (z) => (z < 4 ? s2(lin(0, 0.35, t - p.yes - 0.5 + 0.02 * z)) : s2(lin(z - 3, z + 9, lightAt))), paint: machines, among: known >= 1 ? [board, ...among] : among });

  // the wall with the valves is still there, inside the second year; it goes as the night opens behind the first one
  const d2 = away - BEFORE[1];
  const second = d2 > 0.05 ? PX / d2 : 1e5;
  const opened = smooth(p.a + 0.2, p.a + 1.3, t);
  const inner = 0.856 * second;
  if (opened < 1) {
    const hole = opened * inner;
    const own = eye({ at: [0, 0, -F / (PX / away)], f: F, cx: x, cy: y });
    ctx.save();
    ctx.beginPath();
    if (inner < 2300) ctx.arc(x, y, inner, 0, TURN); else ctx.rect(-60, -60, W + 120, 1200);
    if (hole > 0) { ctx.moveTo(x + hole, y); ctx.arc(x, y, hole, 0, TURN, true); }
    ctx.clip('evenodd');
    valvesWorld(ctx, t, v, { ampoule: false, see: own });
    ctx.restore();
    if (hole > 4) ringGlow(ctx, x, y, hole, 14 + 0.1 * hole, '#ffb861', 0.85 * (1 - smooth(0.8, 1, opened)));
  }

  // the years, the farthest first
  const isYear = smooth(p.a - 0.18, p.a + 0.62, t); // the rim of the wheel turns into the first year
  const split = lin(p.year - 0.04, p.year + 0.5, t);
  if (round <= 0 && split < 1) {
    if (split > 0) gate(ctx, [x, y], away, t, { part: [0, 0.5], down: split ** 2.2, glow: 0, a: 1 - smooth(0.82, 1, split) });
    if (split > 0) gate(ctx, [x, y], away, t, { part: [0.5, 1], glow: 0.6 });
    else gate(ctx, [x, y], away, t, { a: isYear, glow: 0.6 * isYear, wet: opened });
  }
  if (known < 1 && split >= 1) {
    halfRing(ctx, see, { months });
    const radius = 1250 * known ** 1.3;
    if (known > 0) lightOver(ctx, 'the switch', (c) => { c.save(); theSwitch(c, see, t, p, { months }); c.restore(); }, ringOfLight(x, y, 0, radius, Math.min(80, 2 * radius) + 0.4 * radius)); // the half ring belongs to it: its knob stands in front of the months from the start
  }

  // the ampoule comes from the rim of the wheel into the middle
  const settle = q4(lin(p.start - 0.02, p.a + 0.62, t));
  if (settle < 1) {
    const docked = flying(t, v);
    const own = PX / away;
    const wheel = valvesEye(t, v)([0, 0, 0]);
    const out = own / wheel[2];
    emptyAmpoule(ctx, { x: mix(x + (docked.x - wheel[0]) * out, x, settle), y: mix(y + (docked.y - wheel[1]) * out, y, settle), h: Math.exp(mix(Math.log(docked.h * out), Math.log(1.2 * own), settle)), turn: mix(docked.turn, TURN, settle), dark: 1 }, t);
  } else medicine(ctx, see, t, p, first);

  if (round <= 0) yearsNow(t, p, away).forEach((before, j) => { if (j > 0 && away - before > 0.5) gate(ctx, [x, y], away - before, t, { down: fallen(t, p, j), glow: 0.1 }); });
  const u = t - p.yes - 0.02;
  if (u > 0 && u < 1.5) { // copper meets copper
    const [sx, sy, k] = see(SWITCH.put([0.36, HEART[1] + 0.9, -0.72]));
    halo(ctx, sx, sy, 2.5 * k, '#ffc65c', 0.9 * Math.exp(-3.2 * u) * smooth(0, 0.13, u), { grain: 0.25 });
    halo(ctx, sx, sy, 0.9 * k, '#fff3cf', Math.exp(-4.4 * u) * smooth(0, 0.09, u), { grain: 0 });
    sparks(ctx, sx, sy, u, k / 215);
  }
  if (withType) text(ctx, t, p);
}
export const decade = (ctx, t, s) => decadeWorld(ctx, t, s);

// ── 5.08 → 5.09: the rim of the wheel is the first year, and the second one passes us from behind ──
export const wheelIsAYear = {
  k: 'fn', lead: 0.35, dur: 1.02,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    return decadeWorld(ctx, t, s);
  },
};
