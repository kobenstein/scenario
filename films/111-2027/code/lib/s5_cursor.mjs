// 5.06 and 5.07. One evening, every coat but one has gone home. A doctor sits small beside a dark field as high as the wall, and a golden cursor, larger than she is, waits for her.
// She types. Then the words of her e-mail leave their lines and become the outline of a medicine that does not exist yet; the cursor itself is the last piece.
import { art, blob, circlePts, clamp, form, glide, H, halo, kf, lin, limb, mix, mixHex, P, personS, plate, prng, q4, rgba, s2, scaled, sh, soft, W, words } from '../../../../bausatz/index.mjs';
import { flatLook } from '../../../../bausatz/person-parts.mjs';
import { AMPOULE, ampouleToBe } from './ampoule.mjs';
import { smooth } from './passage.mjs';
import { CAST } from './people.mjs';
import { arm, onBody, reachS } from './s1_teile.mjs';
import { clipped } from './s3_teile.mjs';
import { once, step, WHITES } from './s5_teile.mjs';

const MORE = 130; // px that the pictures of the room reach beyond the screen
const FLOOR = 862; // here the wall ends
const FIELD = 706; // the left edge of the dark field; on the other sides it reaches beyond the picture
const BAR = { from: 884, to: 1822, top: 188, foot: 764, wide: 32 }; // the cursor
const HER = { x: 326, y: 956, h: 392 };
const DESK = { left: 398, right: 646, top: 822 };
export const EMPTY = '#c9cffb';
/** Where the medicine stands at the end of 5.07 */
export const THERE = { x: 1512, y: 486, h: 752 };

export const cursorPlan = (s) => ({
  wrote: s.w('wrote'), name: s.w('Rebecca'), last: s.w('Ahrens-Nicklas'), after: s.we('Ahrens-Nicklas'), asking: s.w('asking'), medicine: s.w('medicine'), didnt: s.w("didn't"), exist: s.w('exist'), end: s.r('5.08'),
});

// ── the mail ──
/** The dashes of the empty ampoule in its own measures, [from, middle, to]: listened to while it is drawn once, so that the words land exactly on them */
const dashes = () => once('dashes of the ampoule', () => {
  const found = [];
  const pen = new Proxy({}, { get: (_, name) => {
    if (name === 'moveTo') return (x, y) => found.push([[x, y]]);
    if (name === 'quadraticCurveTo') return (a, b, x, y) => found.at(-1).push([a, b], [x, y]);
    return () => ({});
  }, set: () => true });
  ampouleToBe(pen, 0, 0, AMPOULE.high, 0, { drawn: 1 });
  return found;
});
/** The dashes alone, with lines `thick` times as strong as those of the shared drawing. For the origin and upright: ctx is moved and turned before */
export function dashedAmpoule(ctx, h, { thick = 1, tone = EMPTY } = {}) {
  const k = h / AMPOULE.high;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineWidth = 0.013 * k * thick;
  ctx.strokeStyle = tone;
  ctx.beginPath();
  for (const [from, middle, to] of dashes()) {
    ctx.moveTo(k * from[0], k * from[1]);
    ctx.quadraticCurveTo(k * middle[0], k * middle[1], k * to[0], k * to[1]);
  }
  ctx.stroke();
  ctx.restore();
}
/** The words: { x0, x1, y } on the field, where each of them goes, and when it leaves (0..1). The last dash belongs to the cursor */
const mail = () => once('mail', () => {
  const k = THERE.h / AMPOULE.high;
  const all = dashes().map((dash) => dash.map(([x, y]) => [THERE.x + k * x, THERE.y + k * y]));
  const top = all.reduce((best, dash, i) => (Math.abs(dash[1][0] - THERE.x) + 0.6 * dash[1][1] < Math.abs(all[best][1][0] - THERE.x) + 0.6 * all[best][1][1] ? i : best), 0);
  const cap = all.splice(top, 1)[0];
  const counts = [2, 9, 9, 10, 9, 10];
  counts.push(all.length - counts.reduce((sum, n) => sum + n, 0));
  const random = prng(506);
  const list = counts.flatMap((n, row) => {
    const share = Array.from({ length: n }, () => 0.5 + 1.25 * random());
    const sum = share.reduce((a, b) => a + b, 0);
    const wide = (n > 7 ? 868 + 40 * random() : n * 108) - 24 * (n - 1);
    let x = 914;
    return share.map((part) => { const x0 = x; const x1 = x0 + (wide * part) / sum; x = x1 + 24; return { x0, x1, y: 232 + 81.5 * row }; });
  });
  // every word goes to the piece that lies in its direction, seen from the middle of the ampoule; the two lines of the label take the nearest words
  const angle = (x, y) => Math.atan2(y - THERE.y, x - THERE.x);
  const label = all.slice(-10);
  const near = [...list].sort((a, b) => Math.hypot((a.x0 + a.x1) / 2 - THERE.x, a.y - THERE.y) - Math.hypot((b.x0 + b.x1) / 2 - THERE.x, b.y - THERE.y)).slice(0, label.length);
  const pair = (words_, places) => {
    const byAngle = (get) => (a, b) => angle(...get(a)) - angle(...get(b));
    const sorted = [...places].sort(byAngle((dash) => dash[1]));
    [...words_].sort(byAngle(({ x0, x1, y }) => [(x0 + x1) / 2, y])).forEach((word, i) => {
      const goal = sorted[i];
      word.to = goal[2][0] - goal[0][0] >= 0 ? goal : [...goal].reverse();
    });
  };
  pair(near, label);
  pair(list.filter((word) => !near.includes(word)), all.slice(0, -10));
  for (const word of list) {
    word.late = clamp(((word.x0 + word.x1) / 2 - 900) / 900) * 0.86 + 0.14 * random();
    word.bend = 60 * (random() - 0.5);
  }
  return { list, cap: cap[2][0] >= cap[0][0] ? cap : [...cap].reverse() };
});
/** She types in bursts: where the cursor stands */
const typing = () => once('typing', () => {
  const random = prng(5067);
  const keys = [[0, 0]];
  while (keys.at(-1)[1] < 1) {
    const [t, x] = keys.at(-1);
    const rest = 0.05 + 0.07 * random();
    keys.push([t + rest, x]);
    keys.push([t + rest + 0.1 + 0.05 * random(), Math.min(1, x + 0.042 + 0.034 * random())]);
  }
  return keys;
});
const cursorAt = (t, p) => mix(BAR.from, BAR.to, glide(t - p.wrote, typing()));
export const typedUntil = (p) => p.wrote + typing().at(-1)[0];
const LEAVES = 1.35; // s from the first word that leaves its line to the last one
const FLIES = 0.82;
const leaves = (p) => p.asking - 0.5;

/** How brightly the cursor shines. While she types it does not blink, as cursors do */
function blink(t, p, clip) {
  const long = 1.06;
  const from = clip + 0.62; // it has just come out of the clip, so it is there for a moment
  const off = (start, end) => s2(lin(start, start + 0.13, t)) * (1 - s2(lin(end - 0.13, end, t)));
  let dark = 0;
  for (let i = 0; i < 6; i++) if (from + i * long + 0.5 < p.wrote - 0.1) dark = Math.max(dark, off(from + i * long, from + i * long + 0.5));
  return 1 - dark;
}

// ── the room ──
const wall = () => art('evening wall', W + 2 * MORE, FLOOR + MORE, (c) => {
  const [w, h] = [W + 2 * MORE, FLOOR + MORE];
  const edge = FIELD + MORE;
  c.drawImage(plate(edge, h, (x, y) => clamp(0.3 + 0.52 * (x / edge) - 0.24 * Math.abs(y / h - 0.62) + 0.03 * Math.sin(x / 140 + y / 210)), [[0, '#0c1040'], [0.4, '#1a2069'], [0.75, '#2a3189'], [1, '#3a3f9c']], { grain: 0.2, seed: 5061 }), 0, 0);
  c.drawImage(plate(w - edge, h, (x, y) => clamp(0.74 - 0.5 * (x / (w - edge)) - 0.35 * Math.abs(y / h - 0.52) + 0.02 * Math.sin(x / 260 - y / 170)), [[0, '#050829'], [0.45, '#0a1145'], [1, '#13206a']], { grain: 0.16, seed: 5062 }), edge, 0);
  form(c, (q) => q.rect(0, h - 26, edge - 10, 26), '#232a78', sh(0, h - 30, 0, h - 6, '#4a51b4', 0.7)); // skirting board
  form(c, (q) => q.rect(edge - 14, 0, 14, h), '#0a0f3c', sh(edge - 14, 0, edge - 2, 0, '#5a64c8', 0.9)); // the frame of the field
}, 1);
const floor = () => art('evening floor', W + 2 * MORE, H - FLOOR + MORE, (c) => {
  c.drawImage(plate(W + 2 * MORE, H - FLOOR + MORE, (x, y) => clamp(0.62 - 0.95 * (y / 340) + 0.16 * Math.exp(-(((x - 1100) / 700) ** 2)) + 0.02 * Math.sin(x / 90)), [[0, '#060a2e'], [0.5, '#0f1650'], [1, '#232c86']], { grain: 0.3, seed: 5063 }), 0, 0);
}, 1);
const LIT = { w: 2700, h: 1560, x: 1350, y: 780 };
const SHINE = {
  gold: [[0, '#4a2468', 0], [0.05, '#4a2468', 0.12], [0.18, '#7c3a63', 0.42], [0.36, '#c06a45', 0.66], [0.58, '#ee9f4a', 0.82], [0.8, '#ffd27a', 0.92], [1, '#fff0b8', 1]],
  ember: [[0, '#43237a', 0], [0.06, '#43237a', 0.12], [0.3, '#5c2c74', 0.42], [0.6, '#7d3a66', 0.6], [1, '#a5524f', 0.74]],
};
/** The light of the cursor on the wall, transparent where it does not reach. ember = what remains of it between two blinks */
const onWall = (kind) => art(`${kind} on the evening wall`, LIT.w, LIT.h, (c) => {
  const half = (BAR.foot - BAR.top) / 2;
  c.drawImage(plate(LIT.w, LIT.h, (x, y) => {
    const far = Math.hypot(x - LIT.x, Math.max(0, Math.abs(y - LIT.y) - 0.82 * half));
    return clamp(1.02 * Math.exp(-((far / 330) ** 0.8)) * (1 - smooth(900, 1300, far)));
  }, SHINE[kind], { grain: 0.2, seed: 5064 }), 0, 0);
}, 1);
const paleOnWall = () => art('pale on the evening wall', 1800, 1500, (c) => {
  c.drawImage(plate(1800, 1500, (x, y) => clamp(Math.exp(-((Math.hypot((x - 900) / 0.8, y - 750) / 380) ** 1.3)) * (1 - smooth(600, 740, Math.hypot(x - 900, y - 750)))), [[0, '#3a3fa8', 0], [0.15, '#4a50c0', 0.24], [0.5, '#6f78dc', 0.46], [1, '#a4adf6', 0.62]], { grain: 0.2, seed: 5065 }), 0, 0);
}, 1);
const goldOnFloor = () => art('gold on the evening floor', 1900, 330, (c) => {
  c.drawImage(plate(1900, 330, (x, y) => {
    const beside = Math.abs(x - 950);
    const pool = Math.exp(-((beside / (240 + 1.1 * y)) ** 1.5)) * (1 - y / 420) * 0.62;
    const mirror = Math.exp(-((beside / (15 + 0.12 * y)) ** 2)) * (1 - y / 330) ** 0.8;
    return clamp(Math.max(pool, mirror)) * (1 - smooth(250, 330, y));
  }, [[0, '#4a2468', 0], [0.12, '#6b3266', 0.3], [0.36, '#b8643f', 0.6], [0.62, '#f0a94e', 0.8], [1, '#fff0b8', 0.95]], { grain: 0.34, seed: 5066 }), 0, 0);
}, 1);

/** The hooks beside the door: four are empty, one white coat still hangs there */
const hooks = () => art('coat hooks', 640, 420, (c) => {
  c.translate(20, 60);
  form(c, (q) => q.roundRect(8, 9, 520, 20, 6), rgba('#05072a', 0.42)); // its shadow falls to the left
  form(c, (q) => q.roundRect(24, 0, 520, 20, 6), '#7f5a55', sh(0, 24, 0, 6, '#3b2450', 0.8), sh(560, 0, 330, 0, '#ffd59a', 0.8), sh(0, -3, 0, 5, '#ffe6bd', 0.7));
  [70, 172, 274, 376, 478].forEach((x, i) => {
    const hook = (px, py, colour) => {
      form(c, limb([[px, py + 6], [px + 2, py + 30], [px + 13, py + 37], [px + 21, py + 26]], [4.6, 4.4, 4, 3.4], 20), colour);
      form(c, limb([[px, py + 8], [px + 10, py - 2], [px + 17, py - 12]], [4.2, 3.8, 3.4], 14), colour);
    };
    hook(x - 13, 11, rgba('#05072a', 0.42));
    hook(x, 4, '#d9a657');
    form(c, circlePts(x + 20, 30, 3.2, 14), '#fff0c4');
    if (i > 0) return;
    // the coat: it hangs from its collar, both sleeves down, a little longer than wide
    const [base, lit, dark] = WHITES;
    const coat = [[x - 18, 28], [x + 26, 28], [x + 56, 52], [x + 66, 120], [x + 60, 214, 1], [x + 40, 217, 1], [x + 43, 262], [x + 45, 316, 1], [x - 38, 318, 1], [x - 38, 262], [x - 35, 217, 1], [x - 55, 212, 1], [x - 58, 120], [x - 47, 52]];
    form(c, (q) => blob(q, coat.map(([px, py, ...rest]) => [px - 26, py + 9, ...rest]), { k: 0.4 }), rgba('#05072a', 0.42));
    form(c, (q) => blob(q, coat, { k: 0.4 }), base, sh(x - 66, 0, x + 6, 20, dark, 0.95), sh(x + 74, 0, x + 26, 10, '#fff2cf', 0.95), sh(0, 330, 0, 210, dark, 0.7));
    form(c, limb([[x + 38, 66], [x + 42, 140], [x + 41, 214]], [1.4, 2.4, 1.6], 20), rgba(dark, 0.7));
    form(c, limb([[x - 36, 66], [x - 37, 140], [x - 35, 214]], [1.4, 2.4, 1.6], 20), rgba('#39427c', 0.8));
    form(c, [[x - 12, 28], [x + 4, 96], [x + 22, 28]], '#8a95c6', sh(0, 20, 0, 80, dark, 0.8)); // the open collar
    form(c, limb([[x + 4, 96], [x + 6, 200], [x + 4, 316]], [1.6, 2, 1.6], 20), rgba(dark, 0.75));
    form(c, (q) => q.roundRect(x + 14, 224, 24, 30, 4), rgba('#ffffff', 0.35));
  });
}, 1);

const SEATED = { sit: 1, lean: 0.1, look: CAST.rebecca, hair: 'bun' };
/** Her shadow and that of the desk on the wall behind her: thrown to the left by a light that stands beside her */
const shadowOnWall = () => soft('doctor on the wall', 760, 420, (c) => {
  c.save();
  c.translate(360, 392);
  c.scale(1.28, 1.06);
  personS(c, 0, 0, HER.h, { ...SEATED, t: 0, arms: 'desk', look: flatLook('#04061f') });
  c.restore();
}, 9, 2);

function chair(ctx, t, l) {
  const [x, y] = [HER.x - 12, HER.y];
  const [base, lit, dark] = ['#39408f', '#ffd79a', '#0d1138'];
  const light = (w) => sh(x + w, 0, x + 0.2 * w, 0, lit, 0.75 * l);
  form(ctx, limb([[x - 2, y - 96], [x - 2, y - 14]], [6, 6], 6), dark, sh(x + 6, 0, x - 1, 0, lit, 0.6 * l));
  for (const foot of [-46, 40]) form(ctx, limb([[x - 2, y - 18], [x + foot, y - 5]], [5, 4], 8), dark, sh(0, y - 26, 0, y - 12, lit, 0.4 * l));
  for (const foot of [-48, 42]) form(ctx, circlePts(x + foot, y - 3, 6, 18), '#1a2058');
  form(ctx, (c) => c.roundRect(x - 56, y - 108, 106, 18, 9), base, sh(0, y - 86, 0, y - 100, dark, 0.8), light(56));
  form(ctx, limb([[x - 50, y - 98], [x - 66, y - 170], [x - 62, y - 238]], [6, 7, 9], 24), base, sh(x - 80, 0, x - 60, 0, dark, 0.7), sh(x - 48, 0, x - 62, 0, lit, 0.7 * l));
}
function desk(ctx, t, l, p) {
  const { left, right, top } = DESK;
  const [base, lit, dark] = ['#8d6a8c', '#ffdca0', '#2b1c4e'];
  // the shadow on the floor, away from the light and towards us
  form(ctx, [[left - 170, HER.y + 44], [left - 40, HER.y - 8], [right - 6, HER.y - 6], [right - 70, HER.y + 44]], rgba('#04061f', 0.42));
  for (const [x, wide] of [[left + 26, 9], [right - 30, 11]]) form(ctx, (c) => c.rect(x, top, wide, HER.y + 6 - top), '#59427a', sh(x + wide + 2, 0, x, 0, lit, 0.85 * l), sh(0, HER.y, 0, top, dark, 0.5));
  form(ctx, [[left - 4, top], [left + 12, top - 9], [right - 8, top - 9], [right + 4, top]], mixHex(base, '#ffd59a', 0.3), sh(right + 10, 0, left + 40, 0, lit, 0.95 * l));
  form(ctx, (c) => c.roundRect(left - 4, top, right - left + 8, 12, 3), base, sh(0, top + 14, 0, top + 2, dark, 0.85), sh(right + 8, 0, right - 90, 0, lit, 0.95 * l));
  // the keyboard and its cable, which runs over the edge and to the field
  form(ctx, [[left + 14, top - 5], [left + 18, top - 12], [left + 104, top - 12], [left + 108, top - 5]], '#d5d2ee', sh(left + 112, 0, left + 40, 0, '#fff6dc', 0.9 * l), sh(0, top - 3, 0, top - 9, '#6a5f9c', 0.7));
  const cable = [[left + 107, top - 8], [left + 150, top - 7], [right - 20, top - 8], [right + 8, top - 2], [right + 14, top + 60], [right + 22, FLOOR + 38], [right + 60, FLOOR + 50], [right + 112, FLOOR + 34], [right + 132, FLOOR - 4]];
  form(ctx, limb(cable, cable.map(() => 1.9), 70), '#0b0f38');
  form(ctx, (c) => c.roundRect(right + 119, FLOOR - 32, 26, 34, 4), '#2a3392', sh(right + 148, 0, right + 126, 0, lit, 0.8 * l));
  // a mug
  const m = right - 74;
  form(ctx, limb([[m + 14, top - 34], [m + 25, top - 30], [m + 24, top - 18], [m + 13, top - 15]], [2.6, 2.8, 2.8, 2.4], 20), '#e2ddf2');
  form(ctx, (c) => c.roundRect(m - 15, top - 42, 30, 35, [2, 2, 7, 7]), '#cfc9e8', sh(m - 18, 0, m + 2, 0, '#5a4f8c', 0.9), sh(m + 18, 0, m + 2, 0, '#fff3cd', 0.95 * l));
}

function her(ctx, t, p, l) {
  const down = kf(t, [[p.wrote - 0.62, 0], [p.wrote - 0.1, 1]]); // from her chin to the keys
  const done = kf(t, [[p.didnt - 0.3, 0], [p.exist + 0.2, 1]]);
  const working = smooth(p.wrote - 0.1, p.wrote + 0.05, t) * (1 - smooth(p.didnt - 0.5, p.didnt - 0.2, t));
  const tap = (phase, speed) => 5 * working * Math.max(0, Math.sin(t * speed + phase)) ** 2;
  const keys = [DESK.left + 70, DESK.top - 12];
  const nod = mix(mix(0.22, 0.1, down), 0.85, done) + 0.05 * Math.sin(t * 0.9) + 0.04 * working * Math.sin(t * 5.2);
  const lean = 0.1 + 0.16 * down - 0.26 * done;
  const [base, , dark] = CAST.rebecca.coat;
  const look = { ...CAST.rebecca, coat: [base, step('#dfe5ff', '#ffe3a6', l, 8), dark] }; // the light on her has the colour of what stands before her
  const pose = { ...SEATED, look, t, lean, nod, l: 0.12, r: mix(0.6, 1, l), shade: 0.8, front: 0.4 };
  const unit = HER.h / 1000;
  const chin = [34 - 40 * lean, -628];
  const own = [(keys[0] - HER.x) / unit, (keys[1] - HER.y) / unit];
  reachS(ctx, HER.x, HER.y, HER.h, pose, {
    far: { to: [keys[0] + 17 + 3 * Math.sin(t * 1.3), keys[1] - 2 - tap(1.7, 21)], bend: -1, palm: 0.25, size: 1.1 },
    near: null,
    held: (c) => scaled(c, HER.x, HER.y, unit, (q) => arm(q, look, onBody([-10, -758], pose), [mix(chin[0], own[0], down) + 46 * Math.sin(Math.PI * down), mix(chin[1], own[1], down) - 14 * Math.sin(Math.PI * down) - tap(0, 24) / unit],
      { l: 0.12, r: pose.r, shade: mix(0.42, 0.8, down), bend: -1, thumb: 1, palm: mix(-1.2, 0.25, down), size: 1.12, upper: 152, fore: 148, wide: [mix(42, 48, down), mix(35, 44, down), mix(27, 30, down)] })),
  });
}

/** One of the golden bars of the mail, between its place in the line and its place in the outline */
function piece(ctx, from, to, share, bend, tones) {
  const straight = [[from.x0, from.y], [(from.x0 + from.x1) / 2, from.y], [from.x1, from.y]];
  const hump = bend * Math.sin(Math.PI * share);
  const points = straight.map(([x, y], i) => [mix(x, to[i][0], share) + 0.6 * hump, mix(y, to[i][1], share) - hump]);
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  ctx.quadraticCurveTo(...points[1], ...points[2]);
  ctx.lineWidth = mix(from.thick ?? 14, (0.013 * THERE.h) / AMPOULE.high, share);
  ctx.strokeStyle = step(tones[0], tones[1], smooth(0.35, 1, share), 10);
  ctx.stroke();
}

/**
 * The whole room. shine 0..1 = how brightly the cursor lights it, bar 0..1 = the cursor itself, bare = without the medicine and without the type
 */
export function office(ctx, t, p, { shine = 1, bar = 1, s = null, bare = false } = {}) {
  const gone = kf(t, [[p.didnt - 0.28, 0, q4], [p.exist + 0.08, 1]]); // the cursor becomes the last dash
  const x = cursorAt(t, p);
  const [cx, cy] = [mix(x, mail().cap[1][0], gone), mix((BAR.top + BAR.foot) / 2, mail().cap[1][1], gone)];
  const l = shine * (1 - gone);
  const come = kf(t, [[p.wrote - 4.4, 0], [p.name + 0.6, 1], [p.end, 1.5]]);
  const push = 1.012 + 0.03 * come;
  const drift = 14 * Math.sin((t - p.wrote) * 0.42);
  const depth = (near, draw) => { // the wall stands a little farther away than the desk
    ctx.save();
    ctx.translate(760 + drift * near, 560);
    ctx.scale(1 + (push - 1) * near, 1 + (push - 1) * near);
    ctx.translate(-760, -560);
    draw();
    ctx.restore();
  };
  depth(1, () => {
    ctx.drawImage(wall(), -MORE, -MORE);
    ctx.drawImage(floor(), -MORE, FLOOR);
    for (const [kind, a] of [['ember', Math.min(1, 2 * l)], ['gold', clamp(2 * l - 1)]]) {
      if (a <= 0) continue;
      ctx.save();
      ctx.globalAlpha *= a;
      ctx.drawImage(onWall(kind), 0, LIT.y - cy - MORE, LIT.w, FLOOR + MORE, cx - LIT.x, -MORE, LIT.w, FLOOR + MORE);
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha *= l ** 1.6;
    ctx.drawImage(goldOnFloor(), cx - 950, FLOOR);
    ctx.restore();
    if (gone > 0) {
      ctx.save();
      ctx.globalAlpha *= smooth(0, 1, gone);
      ctx.drawImage(paleOnWall(), 0, 0, 1800, 750 + FLOOR - THERE.y, THERE.x - 900, THERE.y - 750, 1800, 750 + FLOOR - THERE.y);
      halo(ctx, THERE.x, FLOOR + 40, 520, '#7f8af0', 0.4, { flat: 0.2, grain: 0.3 });
      ctx.restore();
    }
    form(ctx, (c) => c.rect(FIELD - 3, -MORE, 3, FLOOR + MORE), rgba('#ffd79a', 0.75 * l));
    ctx.save();
    ctx.globalAlpha *= 0.3 + 0.32 * l;
    ctx.drawImage(shadowOnWall(), HER.x - 480, FLOOR - 344);
    ctx.restore();
    ctx.drawImage(hooks(), 66, 372);
    if (!bare) letter(ctx, t, p, x, gone);
    if (bar > 0) cursor(ctx, t, x, gone, bar);
  });
  if (s) text(ctx, t, s, p);
  depth(1.5, () => {
    halo(ctx, HER.x - 20, HER.y + 2, 170, '#04061f', 0.75, { flat: 0.2, grain: 0.2, op: 'source-over' });
    form(ctx, [[HER.x - 250, HER.y + 40], [HER.x - 60, HER.y - 6], [HER.x + 40, HER.y - 4], [HER.x - 60, HER.y + 40]], rgba('#04061f', 0.4));
    chair(ctx, t, l);
    her(ctx, t, p, l);
    desk(ctx, t, l, p);
  });
}
/** The words on the field, written, then on their way */
function letter(ctx, t, p, x, gone) {
  if (t < p.wrote) return;
  const { list } = mail();
  const landed = t > leaves(p) + LEAVES + FLIES;
  if (landed && gone >= 1) {
    ampouleToBe(ctx, THERE.x, THERE.y, THERE.h, t, { drawn: 1, tone: EMPTY });
    return;
  }
  ctx.save();
  ctx.lineCap = 'round';
  for (const word of list) {
    const written = clamp((x - 30 - word.x0) / (word.x1 - word.x0));
    if (written <= 0) continue;
    const share = q4(lin(leaves(p) + LEAVES * word.late, leaves(p) + LEAVES * word.late + FLIES, t));
    piece(ctx, { x0: word.x0 + 7, x1: mix(word.x0 + 7.1, word.x1 - 7, written), y: word.y }, word.to, share, word.bend, [P.g2, EMPTY]);
  }
  ctx.restore();
}
function cursor(ctx, t, x, gone, bright) {
  const { cap } = mail();
  const long = mix(BAR.foot - BAR.top, Math.hypot(cap[2][0] - cap[0][0], cap[2][1] - cap[0][1]), gone);
  const wide = mix(BAR.wide, (0.013 * THERE.h) / AMPOULE.high, smooth(0, 0.8, gone));
  const middle = [mix(x, cap[1][0], gone), mix((BAR.top + BAR.foot) / 2, cap[1][1], gone) - 90 * Math.sin(Math.PI * gone)];
  if (gone >= 1) return;
  halo(ctx, ...middle, mix(300, 90, gone), P.g2, 0.42 * bright * (1 - gone), { grain: 0.2 });
  ctx.save();
  ctx.translate(...middle);
  ctx.rotate(-Math.PI / 2 * smooth(0.1, 0.9, gone));
  const r = Math.min(wide / 2, mix(7, wide / 2, gone));
  const colour = gone > 0 ? step('#ffe79c', EMPTY, smooth(0.5, 1, gone), 10) : mixHex('#b4604c', '#ffe79c', Math.round(bright * 12) / 12); // between two blinks it still glows a little
  form(ctx, (c) => c.roundRect(-wide / 2, -long / 2, wide, long, r), colour, sh(wide / 2, 0, -0.1 * wide, 0, '#fffdf0', 0.9 * bright * (1 - gone)), sh(-wide / 2 - 1, 0, -wide / 5, 0, '#ffc85e', 0.8 * bright * (1 - gone)));
  ctx.restore();
}
function text(ctx, t, s, p) {
  words(ctx, t, [{ w: 'REBECCA', t: p.name }], 104, 172, { size: 82 });
  words(ctx, t, [{ w: 'AHRENS-NICKLAS,', t: p.last }], 104, 256, { size: 82 });
  words(ctx, t, [{ w: 'KJ’S', t: p.after + 0.12 }, { w: 'DOCTOR', t: p.after + 0.26 }], 107, 316, { size: 38, font: 'sans', weight: 600, sp: 4, color: '#a9d8ff' });
  words(ctx, t, [{ w: 'A', t: p.medicine - 0.12 }, { w: 'MEDICINE', t: p.medicine }], 770, 412, { size: 108 });
  words(ctx, t, [{ w: 'THAT', t: p.medicine + 0.62 }, { w: 'DIDN’T', t: p.didnt }], 770, 530, { size: 108 });
  words(ctx, t, [{ w: 'EXIST', t: p.exist }], 770, 648, { size: 108 });
}

export function email(ctx, t, s) {
  const p = cursorPlan(s);
  const b = blink(t, p, s.a);
  office(ctx, t, p, { shine: 0.5 + 0.5 * b, bar: b, s });
}

// ── 5.05 → 5.06: the real picture folds shut from both sides, and of its light a cursor remains ──
export const clipBecomesCursor = {
  k: 'fn', lead: 0.12, dur: 0.84,
  fn(ctx, u, clip, after, t, s) {
    if (u === 0) return clip(ctx);
    if (u >= 1) return after(ctx);
    const p = cursorPlan(s);
    const shut = s2(lin(0, 0.86, u));
    const low = smooth(0.3, 0.98, u);
    const x = mix(W / 2, BAR.from, shut);
    const y = mix(H / 2, (BAR.top + BAR.foot) / 2, low);
    const half = [Math.exp(mix(Math.log(W / 2 + 14), Math.log(BAR.wide / 2), shut)), Math.exp(mix(Math.log(H / 2 + 14), Math.log((BAR.foot - BAR.top) / 2), low))];
    office(ctx, t, p, { shine: smooth(0.1, 0.95, u), bar: 0 });
    const gold = smooth(0.42, 0.94, u);
    const box = (more) => (c) => c.roundRect(x - half[0] - more, y - half[1] - more, 2 * (half[0] + more), 2 * (half[1] + more), 7);
    halo(ctx, x, y, 300 + 200 * (1 - gold), P.g2, 0.42 * gold, { grain: 0.2 });
    const size = Math.max(half[0] / (W / 2), half[1] / (H / 2)); // the picture is always as large as the opening
    if (gold < 1) clipped(ctx, box(0), (c) => {
      c.translate(x, y);
      c.scale(size, size);
      c.translate(-W / 2, -H / 2);
      clip(c);
    });
    ctx.save();
    ctx.globalAlpha *= gold;
    form(ctx, box(0), '#ffe79c', sh(x + half[0], 0, x - 0.2 * half[0], 0, '#fffdf0', 0.9), sh(x - half[0] - 1, 0, x - 0.4 * half[0], 0, '#ffc85e', 0.8));
    ctx.restore();
    const edge = smooth(0.02, 0.2, u) * (1 - gold); // the two folding edges glow
    if (edge > 0) for (const side of [-1, 1]) form(ctx, (c) => c.rect(x + side * half[0] - (side < 0 ? 5 : 1), y - half[1], 6, 2 * half[1]), rgba('#ffe9b4', edge));
    return undefined;
  },
};
