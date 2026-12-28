// 10.17 to 10.20: a quick fix before lunch, a week with five cold soups. Then the robot's hand walks on its fingers along the table until a finger tip lies on your lunch box, and you push the box far down the table.
import { clamp, form, lin, mix, mixHex, orb, P, personS, rgba, ring, s2, sh, STRIDE } from '../../../../bausatz/index.mjs';
import { above, capsule, card, CAST, cloth, cutlery, dish, handS, label, LINEN, lunchbox, matter, oval, part, PITCH, place, places, plank, SHELL, steam, tableOn, YOURS } from './signs.mjs';
import { eye, eyeBetween, roundJoin } from './s1.mjs';
import { sleeve } from './hook-parts.mjs';
import { flight } from './s6-fly.mjs';
import { cardFalls, come, EVENING, field, FULL, NIGHT, VELVET } from './s10.mjs';
import { line } from './s10-rope.mjs';
import { fixedCard } from './s10-land.mjs';

const clipTop = (ctx, T) => { ctx.beginPath(); [[T.from, -T.width / 2], [T.to, -T.width / 2], [T.to, T.width / 2], [T.from, T.width / 2]].map((at) => T.spot(...at)).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.clip(); };
/** Lamplight on the cloth round u, v, r metres wide, flat = how flat we see it */
function glowOn(ctx, T, u, v, r, colour, a, flat) {
  ctx.save();
  clipTop(ctx, T);
  ctx.translate(...T.spot(u, v));
  ctx.scale(1, flat);
  const wide = r * T.k(u, v);
  form(ctx, oval([0, 0], wide), null, orb(0, 0, wide, colour, a, 0.9));
  ctx.restore();
}
/** Soup in a plate, cold 0..1 = its colour goes and a skin wrinkles on it */
const soup = (cold) => (ctx, on) => {
  const share = Math.round(cold * 10) / 10;
  const round = (r, dx = 0, dy = 0) => Array.from({ length: 40 }, (_, i) => on(dx + r * Math.cos((i / 40) * 2 * Math.PI), dy + r * Math.sin((i / 40) * 2 * Math.PI), 0.07));
  const [x, y] = on(-0.2, 0.3, 0.07);
  const [far] = on(0.7, 0.3, 0.07);
  form(ctx, round(0.68), mixHex('#e58a36', '#7d7aa8', share), orb(x, y, Math.abs(far - x) * 1.2, mixHex('#ffd47a', '#b7bfe6', share), 0.9));
  for (const [dx, dy, r] of [[0.2, 0.2, 0.1], [-0.3, -0.1, 0.08], [0.1, -0.34, 0.09]]) form(ctx, round(r, dx, dy), mixHex('#3f9a6a', '#5a5f92', share));
  if (cold > 0.4) { ctx.save(); ctx.globalAlpha *= lin(0.4, 1, cold) * 0.7; ctx.strokeStyle = '#d5dcf6'; ctx.lineWidth = 2.4; for (const r of [0.3, 0.46, 0.58]) { ctx.beginPath(); round(r, 0.04, 0.02).slice(3, 24).forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); } ctx.restore(); }
};

// ── 10.17: before lunch ──
const NOON = { at: [1.32, -1.98], h: 1.62, yaw: 0.14, yh: 170, f: 1330 };
const SOUP_U = 2.36;
const noonTable = (t, s) => tableOn(eye({ ...NOON, at: [NOON.at[0] + 0.08 * lin(s.a, s.b, t), NOON.at[1]] }), { at: [-1.2, 0], length: 9, width: 1.06, lamp: [0.2, 3, 0.9] });
const NOTE = { u: 1.2 + 1.4, v: 0.36, size: 0.73 }; // the card on this table
function beforeLunch(ctx, t, s, { sign = true } = {}) {
  field(ctx, 'noon', EVENING, 0.62, [640, 120, 900, 420, 0.4], [1800, 900, 700, 500, -0.3]);
  // the light of noon through a window lies on the wall
  for (const x of [240, 470, 900, 1130]) form(ctx, [[x, -120], [x + 190, -120], [x + 270, 330], [x + 80, 330]], rgba('#ffe9b8', 0.5));
  const T = noonTable(t, s);
  cloth(ctx, T, { light: LINEN.dusk, sway: t, legs: null, hem: 0.5 });
  glowOn(ctx, T, 1.2 + 1.4, 0, 1.7, '#fff0c4', 0.8, 0.46);
  for (let i = 0; i < 3; i++) place(ctx, T, 1.2 + 0.34 + i * 0.62, { v: 0.06 });
  const at = [1.2 + SOUP_U, -0.02];
  dish(ctx, T, ...at, { r: 0.2, food: soup(0) });
  cutlery(ctx, T, 'spoon', at[0] + 0.3, at[1] - 0.04, {});
  const [sx, sy] = T.spot(at[0], 0.02, 0.05);
  steam(ctx, sx, sy, 250, t, { strength: 0.9, colour: '#fff6e4', strands: 3, spread: 0.24 });
  // the line of the problem is short: three places, then it is over
  const run = s2(lin(s.w('quick') - 0.3, s.w('before') - 0.05, t));
  const end = mix(-0.4, 2.02, run);
  line(ctx, (m) => { const u = 1.2 + end - m; const v = -0.33 + 0.018 * Math.sin(u * 9); const [x, y] = T.spot(u, v, 0.02); return [x, y, T.k(u, v)]; }, end + 1.1, [500, -300], { thick: 0.03, each: 0.8 });
  // you sit down to it, the spoon goes in
  const here = come(t, s.w('before') - 0.35, 0.55);
  if (here > 0) {
    const dip = Math.sin(3.4 * (t - s.w('lunch')));
    const [hx, hy] = [sx + 270 + 520 * (1 - here), sy - 190 + 16 * dip];
    const light = matter('#a59cc6', '#fff3d6', '#4a3f80', '#ffffff');
    part(ctx, capsule([hx + 40, hy - 44], [sx + 76 + 520 * (1 - here), sy - 26 + 16 * dip], 6, 5), light, [600, -300], { edge: 0.2 });
    part(ctx, oval([sx + 56 + 520 * (1 - here), sy - 12 + 16 * dip], 34, 18, 2.4), light, [600, -300], { edge: 0.1 });
    sleeve(ctx, [2120, 610], [hx + 26, hy + 14], { who: YOURS, wide: [92, 56], size: 1.05, bend: -1, long: [250, 260], pose: 'pinch', flip: true, lamp: [600, -300] });
  }
  if (sign) lunchCard(ctx, t, s);
}
/** Where the card stands: middle of its foot, width */
function lunchSpot(t, s) {
  const T = noonTable(t, s);
  return [...T.spot(NOTE.u, NOTE.v), NOTE.size * T.k(NOTE.u, NOTE.v)];
}
/** It says FIXED until the word “before”, then it turns round */
function lunchCard(ctx, t, s) {
  const [x, y, w] = lunchSpot(t, s);
  const turn = Math.PI * s2(lin(s.w('before') - 0.24, s.w('before') + 0.12, t));
  if (turn < Math.PI / 2) { card(ctx, x, y, w, { turn, text: '“FIXED”' }); return; }
  const text = (c) => {
    label(c, 'BEFORE', 0, -6, { size: 21, align: 'center', color: P.ink });
    label(c, 'LUNCH', 0, 17, { size: 23, align: 'center', color: '#8a3f2a', a: come(t, s.w('lunch') - 0.12, 0.16) });
  };
  card(ctx, x, y, w, { turn: Math.PI - turn, text, flap: 0.1 * ring(t - s.w('lunch'), 3, 7) });
}
/** 10.16 to 10.17: the card comes along */
export const ontoTheSoup = (next) => ({
  k: 'fn', lead: 0.4, dur: 0.95,
  fn(ctx, u, before, after, t, s) {
    const [x, y, w] = lunchSpot(t, next.s);
    const there = u > 0.95;
    flight(ctx, u, before, there ? after : (c) => beforeLunch(c, t, next.s, { sign: false }), {
      a: fixedCard(t, s), b: [x, y - 0.28 * w, w / 2], m: [960, 500, 520], edge: (r) => plank(-r, -0.56 * r, 2 * r, 1.12 * r),
      carrier(c, [cx, cy, r], v) {
        if (!there) card(c, cx, cy + 0.56 * r, 2 * r, { text: '“FIXED”', a: lin(0, 0.012, v) });
      },
    });
  },
});

// ── 10.18: a whole week ──
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
const WEEK = { at: [2.5, 0.02], px: [960, 462], k: 318, rot: -0.09 };
const dayU = (i) => 0.5 + i * 1.0;
const weekTable = (t, s) => { const go = lin(s.a - 0.5, s.b + 0.5, t); return tableOn(above({ ...WEEK, k: WEEK.k * (1 + 0.035 * go), rot: WEEK.rot + 0.02 * go }), { at: [-6, 0], length: 18, width: 2.2, lamp: [1, 3, 2.4] }); };
function week(ctx, t, s) {
  const T = weekTable(t, s);
  form(ctx, FULL, '#0b0f3a');
  cloth(ctx, T, { light: LINEN.moon });
  glowOn(ctx, T, 6 + 1.2, 0.3, 2.6, '#c9d6ff', 0.6, 1);
  const head = mix(-1.4, 7, lin(s.w('ate') - 0.75, s.w('week') + 0.15, t)); // the line runs through the week
  line(ctx, (m) => { const u = head - m; const [x, y] = T.spot(6 + u, 0.05 + 0.5 * Math.sin((u - 0.5) * Math.PI + Math.PI / 2) * 0.62); return [x, y, T.k(u)]; }, Math.max(0, head + 1.6), [500, -300], { thick: 0.032, each: 0.9 });
  DAYS.forEach((day, i) => {
    const u = dayU(i);
    const cold = clamp((head - u + 0.2) * 1.4);
    const v = i % 2 ? 0.34 : -0.3; // the line goes round every plate
    dish(ctx, T, 6 + u, v, { r: 0.26, light: 'moon', food: soup(cold), roll: 0 });
    cutlery(ctx, T, 'spoon', 6 + u + 0.36, v - 0.02, { light: 'moon' });
    const [x, y] = T.spot(6 + u, v);
    if (cold < 1) steam(ctx, x, y, 170, t + i, { strength: 0.7 * (1 - cold), colour: '#ffffff' });
    const [lx, ly] = T.spot(6 + u, i % 2 ? 0.72 : -0.86);
    label(ctx, day, lx, ly + 26, { size: 122, align: 'center', color: '#f4f0ff', a: come(t, s.r('10.18') - 0.1 + 0.26 * i, 0.2) });
  });
}
/** A plate of soup in any size, between two pictures. flat = height against width */
const bowl = (cold) => (ctx, [x, y, r], flat, v) => {
  const share = Math.round(cold(v) * 10) / 10;
  const light = matter(mixHex('#ecd9cc', '#8d9de0', share), mixHex('#fff6e2', '#dbe3ff', share), mixHex('#8a6f9f', '#38458f', share), '#ffffff');
  part(ctx, oval([x, y], r, r * flat, 0, 70), light, [x - 600, y - 700], { edge: 0.04, wrap: 0.34 });
  part(ctx, oval([x, y], r * 0.72, r * 0.72 * flat, 0, 60), light, [x + 600, y + 700], { edge: 0.04 });
  form(ctx, oval([x, y], r * 0.68, r * 0.68 * flat, 0, 60), mixHex('#e58a36', '#7d7aa8', share), orb(x - 0.2 * r, y - 0.2 * r, r, mixHex('#ffd47a', '#b7bfe6', share), 0.9));
};
/** 10.17 to 10.18: your soup is the soup of Monday */
const soupToMonday = roundJoin(
  (t, s) => { const T = noonTable(t, s); const [x, y] = T.spot(1.2 + SOUP_U, -0.02, 0.02); return [x, y, 0.2 * T.k(1.2 + SOUP_U), 0.42]; },
  (t, s) => { const T = weekTable(t, s); const [x, y] = T.spot(6 + dayU(0), -0.3); return [x, y, 0.26 * T.k(0), 1]; },
  { m: [820, 540, 430], lead: 0.4, dur: 0.95, draw: bowl((v) => 0.3 * v) },
);

// ── 10.19 and 10.20: the hand walks ──
const BONES = [{ base: [98, -9], lengths: [50, 31, 25], end: 9 }, { base: [100, -12], lengths: [54, 34, 27], end: 9 }];
/** Where the tip of finger i lies, seen from the wrist, in px. pose.each holds the bends of both */
function tipOf(pose, i, angle, size) {
  const { base, lengths, end } = BONES[i];
  let [x, y, way] = [...base, 0];
  lengths.forEach((long, k) => { way += pose.each[i][k]; x += Math.cos(way) * long; y += Math.sin(way) * long; });
  x += Math.cos(way) * end;
  y += Math.sin(way) * end;
  return [size * (x * Math.cos(angle) - y * Math.sin(angle)), size * (x * Math.sin(angle) + y * Math.cos(angle))];
}
const FOLDED = { 2: [1.35, 1.5, 0.9], 3: [1.4, 1.5, 0.9] };
/** Two fingers as legs, ph = steps so far */
function walking(ph) {
  const leg = (shift) => {
    const a = Math.PI * (ph + shift);
    const swing = Math.max(0, Math.cos(a)); // it comes forward, bent
    return [-0.46 * Math.sin(a) + 0.1 - 0.3 * swing, 0.16 + 0.85 * swing, 0.1 + 0.3 * swing];
  };
  return { f: [0, 0, 0], fan: 0, th: [0.42, 0.5], each: { ...FOLDED, 0: leg(0), 1: leg(1) } };
}
const mixPose = (a, b, u) => ({ f: a.f, fan: 0, th: a.th.map((v, i) => mix(v, b.th[i], u)), each: Object.fromEntries([0, 1, 2, 3].map((i) => [i, a.each[i].map((v, k) => mix(v, b.each[i][k], u))])) });
const TOUCH = { f: [0, 0, 0], fan: 0, th: [0.5, 0.3], each: { ...FOLDED, 0: [-0.16, 0.34, 0.24], 1: [0.95, 1.25, 0.8] } };
const RESTS = { f: [0, 0, 0], fan: 0, th: [0.5, 0.3], each: { 0: [0.2, 0.4, 0.3], 1: [0.28, 0.45, 0.32], 2: [0.36, 0.5, 0.34], 3: [0.44, 0.55, 0.36] } };
const HAND = 2.7; // px per unit of the hand where the camera begins
const STEP = 0.62; // it goes from place to place
const BOX_U = 7.6;
const BOX_W = 0.5;
const NEARBY = { at: [0, -2.05], h: 1.2, yaw: 0.1, yh: 470, f: 1500 };
/** Middle finger tips on the table, in metres along it */
const walked = (t, s) => { const u = lin(s.a - 0.3, s.w('within') - 0.1, t); return mix(1.1, BOX_U - 0.92, 0.75 * u + 0.25 * s2(u)); };
const pushed = (t, s) => { const u = lin(s.w('longer') + 0.1, s.w('there') + 0.1, t); return BOX_U + 7.2 * (0.35 * u + 0.65 * s2(u)); };
function handEye(t, s) {
  const x = walked(t, s);
  const follow = { ...NEARBY, at: [x + 0.46, NEARBY.at[1]] };
  const away = { ...NEARBY, at: [BOX_U - 1.02, -1.72], h: 1.42, yaw: 0.86, yh: 330, f: 1240 };
  return eyeBetween(follow, away, s2(lin(s.w('longer') - 0.15, s.w('later') + 0.7, t)));
}
const nightTable = (S) => tableOn(S, { at: [0, 0], length: 34, width: 1.0, lamp: [BOX_U, 3, -1] });
const MOON = [1180, 250, 168];
function moonNight(ctx, view) {
  const slide = -260 * view.yaw - 16 * (view.at[0] - 1);
  field(ctx, 'hand night', NIGHT, 0.3, [MOON[0], MOON[1], 760, 520, 0.6]);
  part(ctx, oval([MOON[0] + slide * 0.4, MOON[1]], MOON[2], undefined, 0, 70), matter('#ffe3b0', '#fffbe8', '#c9a0b8', '#ffffff'), [MOON[0] - 500, -300], { edge: 0.03 });
  const base = view.yh + 20;
  for (const [k, colour, high, drift] of [[0, '#2b3a90', 120, 0.6], [1, '#1c2873', 64, 1]]) {
    const points = Array.from({ length: 42 }, (_, i) => { const x = -160 + i * 56; const w = x - slide * drift; return [x, base - high * (0.55 + 0.3 * Math.sin(w * 0.0042 + k * 2) + 0.2 * Math.sin(w * 0.0097 + k))]; });
    form(ctx, [...points, [2140, 1300], [-160, 1300]], colour, sh(0, base + 160, 0, base - 120, k ? '#3a4aa6' : '#5a6cc8', 0.6));
  }
  form(ctx, plank(-120, base + 40, 2160, 900), '#0c1144', sh(0, 1100, 0, base, '#26327e', 0.7));
}
/** The box at u with its warm light, squash = it is pushed */
function yourBox(ctx, T, u, { lean = 0, press = 0 } = {}) {
  const [x, y] = T.spot(u, -0.08);
  const w = BOX_W * T.k(u, -0.08);
  form(ctx, oval([x + 0.04 * w, y + 2], 0.62 * w, 0.09 * w), rgba('#060a2c', 0.65));
  lunchbox(ctx, x, y, w, { shadow: 0, angle: lean, squash: press, lamp: [x + 300, y - 900] });
  return [x, y, w];
}
function finger(ctx, t, s) {
  const view = handEye(t, s);
  const S = eye(view);
  moonNight(ctx, view);
  const T = nightTable(S);
  const x = walked(t, s);
  const boxU = pushed(t, s);
  // you walk behind the table and push the box away from it
  const push = come(t, s.w('longer') - 0.65, 0.55);
  if (push > 0) {
    const go = lin(s.w('longer') + 0.1, s.w('there') + 0.1, t);
    const pu = boxU - 0.62 - 1.6 * (1 - push);
    const [px, py] = S.to(pu, 0, 0.78);
    const h = 1.66 * S.size(pu, 0.78);
    const still = lin(0.9, 1, go);
    personS(ctx, px, py, h, { ...CAST.you, t, arms: 'none', bow: 0.02 + 0.22 * (1 - still), nod: 0.1, ph: pu / (STRIDE * 1.66), amp: 0.85 * (1 - still), l: 0.4, r: 1 });
    const box = T.spot(boxU - 0.24, 0.1, 0.34);
    const holds = come(t, s.w('longer') - 0.22, 0.26); // first you are there, then your hand lies on it
    const [hx, hy] = [mix(px + 0.13 * h, box[0], holds), mix(py - 0.47 * h, box[1], holds)];
    sleeve(ctx, [px + 0.07 * h * (1 - still), py - 0.74 * h + 0.02 * h], [hx, hy], { who: YOURS, wide: [0.055 * h, 0.034 * h], long: [0.18 * h, 0.17 * h], size: 0.0007 * h, bend: 1, pose: 'flat', lamp: [1500, -200] });
  }
  cloth(ctx, T, { light: VELVET, sway: t, legs: '#0b0f3a', hem: 0.42 });
  ctx.save();
  clipTop(ctx, T);
  form(ctx, FULL, rgba('#141a66', 0.42));
  ctx.restore();
  glowOn(ctx, T, boxU, -0.05, 1.5, '#ffc884', 0.85, 0.3);
  const ph = (x - 1.1) / (STEP / 2) / 2;
  const count = Math.floor(34 / PITCH) - 1;
  places(T, count, (i, u) => {
    if (Math.abs(u - boxU) < 0.34 || (u > BOX_U + 0.3 && u > boxU - 0.3)) return; // ahead of the box the cloth is still empty
    const step = x - u;
    const jolt = step > 0 && t < s.w('within') ? 0.12 * Math.exp(-7 * step) * Math.sin(40 * step) : 0;
    place(ctx, T, u, { light: 'hall', v: 0.12, roll: jolt, drop: u > BOX_U ? clamp(0.5 + (boxU - u - 0.3) * 1.2) : 1, full: T.k(u) > 260 });
  });
  const reach = s2(lin(s.w('within') - 0.35, s.w('reach') - 0.02, t));
  const leave = s2(lin(s.w('longer') - 0.66, s.w('longer') - 0.16, t)); // it makes room for you
  const [bx, by, bw] = yourBox(ctx, T, boxU, { press: 0.22 * ring(t - s.w('reach'), 4, 7) });
  // the hand
  const spot = T.spot(x, -0.06);
  const size = HAND * (T.k(x, -0.06) / 731);
  const stride = walking(ph * 2);
  const [a0, a1] = [1.22, 0.62];
  const pose = leave > 0 ? mixPose(TOUCH, RESTS, leave) : mixPose(stride, TOUCH, reach);
  const angle = mix(mix(a0, a1, reach) + 0.05 * Math.sin(2 * Math.PI * ph) * (1 - reach), 0.42, leave);
  const tips = [0, 1].map((i) => tipOf(pose, i, angle, size));
  const low = Math.max(tips[0][1], tips[1][1]);
  const walkAt = [spot[0] - 60 * size, spot[1] - low];
  const lid = [bx - 0.26 * bw, by - 0.84 * bw];
  const touchAt = [lid[0] - tips[0][0], lid[1] - tips[0][1] + 6];
  const restU = T.spot(BOX_U - 0.62, -0.08);
  const restAt = [restU[0] - 120 * size, restU[1] - low];
  const wrist = [0, 1].map((k) => mix(mix(walkAt[k], touchAt[k], reach) - (k ? 60 * Math.sin(Math.PI * reach) : 0), restAt[k], leave));
  const shade = [0, 1].map((i) => wrist[0] + tips[i][0]);
  for (const sx of shade) form(ctx, oval([sx - 20 * size, spot[1] + 6], 44 * size, 7 * size), rgba('#060a2c', 0.5 * (1 - reach)));
  handS(ctx, ...wrist, size, { who: SHELL.moon, pose, angle, arm: 900, armR: [36, 74], lamp: [MOON[0] + 200, -300] });
  // the card that says it
  laterCard(ctx, T, t, s.w('later') + 0.1);
}
const laterAt = (T) => { const u = BOX_U + 1.9; const [x, y] = T.spot(u, -0.36); return [x, y, 0.9 * T.k(u, -0.36)]; };
function laterCard(ctx, T, t, land) {
  const [x, y] = laterAt(T);
  cardFalls(ctx, T, BOX_U + 1.9, -0.36, t, land, { size: 0.9, text: 'LATER', lamp: [x + 500, y - 800] });
}
/** The card near your box, for the way into the morning: [x, y of its middle, half width] */
export const laterSpot = (t, s) => { const [x, y, w] = laterAt(nightTable(eye(handEye(t, s)))); return [x, y - 0.28 * w, w / 2]; };
/** 10.18 to 10.19: the plate of Friday is the plate on which the finger steps */
const fridayToHand = roundJoin(
  (t, s) => { const T = weekTable(t, s); const [x, y] = T.spot(6 + dayU(4), -0.3); return [x, y, 0.26 * T.k(0), 1]; },
  (t, s) => { const T = nightTable(eye(handEye(t, s))); const u = PITCH * 3.5; const [x, y] = T.spot(u, 0.12, 0.01); return [x, y, 0.135 * T.k(u, 0.12), 0.2]; },
  { m: [1060, 560, 400], lead: 0.4, dur: 1, draw: bowl(() => 1) },
);

export default (T, intoTheMorning) => [
  { id: '10.17', draw: beforeLunch, out: soupToMonday },
  { id: '10.18', draw: week, out: fridayToHand },
  { id: '10.19', draw: finger, out: intoTheMorning },
];
