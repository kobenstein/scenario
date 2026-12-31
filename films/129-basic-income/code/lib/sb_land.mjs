// S.74, S.75, the picture this film has been heading for: the clods have come down and grown into the golden floor, the torn paycheck flies as a kite on your string, far away the cyan lights work. And the picture that stays at the end.
import { art, form, H, kf, lin, mix, P, personS, prng, ring, rgba, sh, stage, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { folk, little } from './s6_parts.mjs';
import { held } from './s7_parts.mjs';
import { clod, floorEye, mug, paycheck, pinNote, placed, thread, WHO } from './signs.mjs';
import { glow, ground, motes, nightfall, rect, settle, stroke } from './sb_parts.mjs';

export const F = 1500;
const skyArt = () => art('129k land sky', 2700, 1100, (c) => {
  c.drawImage(ground('k land sky', 2700, 1100, [[1700, 960, 520, 2.6, 0.72]], { stops: [[0, '#1e2456'], [0.28, '#43467e'], [0.54, '#86699a'], [0.74, '#da967c'], [0.9, '#fac98c'], [1, '#fff0c4']], low: 0.2, seed: 1401 }), 0, 0);
  form(c, (q) => q.arc(1700, 905, 62, 0, 7), '#fffbe8');
  for (const [x, y, w, a] of [[420, 330, 520, 0.2], [980, 210, 380, 0.14], [2050, 300, 560, 0.18], [1500, 480, 460, 0.2], [240, 610, 480, 0.2]]) form(c, (q) => { q.moveTo(x - w / 2, y); q.bezierCurveTo(x - w * 0.2, y - 40, x + w * 0.1, y - 34, x + w / 2, y); q.bezierCurveTo(x + w * 0.2, y + 14, x - w * 0.2, y + 14, x - w / 2, y); }, rgba('#ffd9b4', a));
});
/** The machines that work far away: halls and masts along the horizon, 2700 × 200, foot at the lower edge */
const PLANT = (() => { const v = prng(1402); return Array.from({ length: 26 }, (_, i) => ({ x: 40 + i * 104 + 30 * v(), w: 50 + 60 * v(), h: 26 + 52 * v(), kind: Math.floor(v() * 3), seed: v() })); })();
const plantArt = () => art('129k far plant', 2700, 200, (c) => { for (const { x, w, h, kind } of PLANT) { const tone = '#4a4680'; form(c, kind === 1 ? (q) => { q.moveTo(x, 200); q.lineTo(x, 200 - h * 0.5); q.arc(x + w / 2, 200 - h * 0.5, w / 2, Math.PI, 0); q.lineTo(x + w, 200); q.closePath(); } : rect(x, 200 - h, w, h), tone, sh(x + (x < 1700 ? w + 10 : -10), 0, x + w / 2, 0, '#e8a08c', 0.6)); if (kind === 2) form(c, rect(x + w * 0.4, 200 - h - 46, 6, 50), tone); } });
/** What came down: kind, x and z of its middle in metres, width, seed */
const LANDED = [
  { kind: 'town', x: 15.5, z: 44, w: 15, seed: 3 }, { kind: 'block', x: -17, z: 38, w: 12, seed: 5 }, { kind: 'street', x: -1.5, z: 34, w: 12.5, seed: 7 }, { kind: 'doctor', x: 12.8, z: 25, w: 9, seed: 2 },
  { kind: 'houses', x: -9.4, z: 20, w: 9.4, seed: 4 }, { kind: 'shop', x: 7.2, z: 13.5, w: 6.4, seed: 6 }, { kind: 'home', x: -7.4, z: 9.5, w: 6.2, seed: 1 }, { kind: 'car', x: 2.1, z: 9.8, w: 4.0, seed: 8 },
];
/** People who have time: what they do, where, when they come */
const PEOPLE = [
  { x: -3.2, z: 12.5, i: 1, o: { arms: 'reach', raise: 0.9, turn: 0.4 } }, { x: -2.2, z: 12.8, i: 6, o: { arms: 'hold', raise: 0.6, turn: -0.5 }, small: 0.62 }, { x: 4.6, z: 17, i: 9, o: { sit: 1, turn: -0.3 } }, { x: 5.4, z: 17.2, i: 12, o: { sit: 1, turn: 0.5 } },
  { x: 0.4, z: 22, i: 3, o: { back: 1, away: 0.9, arms: 'pocket' } }, { x: -13, z: 27, i: 14, o: { arms: 'carry' } }, { x: 9.8, z: 20, i: 5, o: { back: 1, away: 0.8 } }, { x: -5.8, z: 25, i: 8, o: { arms: 'pocket', turn: 0.4 } }, { x: 3.2, z: 28, i: 11, o: { turn: -0.4 } }, { x: 18, z: 31, i: 2, o: { arms: 'hold', raise: 0.8 } }, { x: 2.4, z: 28.3, i: 17, o: { turn: 0.5, arms: 'carry' } },
];
/** The land. down(i) = 0..1 how far clod i has come down, lights = 0..1 how many of the machines work, out(i) = 0..1 person i has come out */
export function land(ctx, t, S, { down = () => 1, landedAt = () => -9, lights = 1, out = () => 1 } = {}) {
  const shift = -S.x * 12;
  ctx.drawImage(skyArt(), -390 + shift, S.yh - 940, 2700, 1100);
  glow(ctx, 1310 + shift, S.yh - 30, 760, '#ffe0a0', 0.34);
  ctx.drawImage(plantArt(), -390 + shift, S.yh - 197, 2700, 200);
  PLANT.forEach(({ x, w, h, seed }, i) => {
    const on = lin(i / 30, i / 30 + 0.12, lights);
    if (on <= 0) return;
    const [px, py] = [-390 + shift + x + w / 2, S.yh - h * 0.55];
    const beat = 0.6 + 0.4 * Math.sin(t * (1.6 + seed) + i * 2.3);
    glow(ctx, px, py, 74, P.c2, 0.85 * on * beat);
    for (let k = 0; k < 3; k++) form(ctx, rect(px - w * 0.3 + k * w * 0.22, py - 4, w * 0.13, 7), rgba('#c8fff8', on * (0.45 + 0.55 * (Math.sin(t * 2.2 + i * 3 + k * 2.1) > -0.2 ? 1 : 0.2))));
  });
  form(ctx, rect(-20, S.yh, W + 40, H - S.yh + 40), '#8a5a4c');
  floorEye(ctx, S, { x0: -46, x1: 46, z0: -10, z1: 150, plank: 0.62, long: 5.2, light: [5, 11, 17], tones: ['#6a4048', '#c48638', '#fbd584'], fog: '#e8a880', seed: 11 });
  glow(ctx, 1250 + shift, S.yh + 10, 1000, '#ffd9a0', 0.42, { flat: 0.2 });
  const thing = (item, i) => {
    const k = S.k(item.z);
    const u = down(i);
    if (u <= 0) return;
    const [x, y] = S.pt(item.x, 0, item.z);
    const w = item.w * k;
    const above = Math.max(7.5 * k, y + 0.62 * w) * (1 - u); // they come from above the picture
    // its shadow waits for it on the floor
    form(ctx, (c) => c.ellipse(x - 0.05 * w, y + 0.012 * w, w * (0.4 + 0.14 * u), w * 0.045, 0, 0, 7), rgba('#2a1438', 0.5 * u ** 2));
    form(ctx, [[x - w * 0.42, y], [x + w * 0.42, y], [x + w * 0.2, y + w * 0.2 * u], [x - w * 0.66, y + w * 0.2 * u]], rgba('#2a1438', 0.26 * u ** 3));
    ctx.save();
    ctx.beginPath(); ctx.rect(x - w, -2000, 2 * w, 2000 + y + 0.004 * w); ctx.clip(); // the earth sinks into the boards
    if (u < 1) for (const dx of [-0.36, 0.36]) thread(ctx, [x + dx * w * 1.04, y - above - 9 * k], [x + dx * w, y - above], { thick: Math.max(1.5, 0.035 * k), a: 1 - lin(0.75, 1, u) });
    clod(ctx, x, y - above, w, { kind: item.kind, seed: item.seed, haze: item.z > 30 ? 0.35 : 0, den: item.z > 30 ? 0.7 : 1.3, rot: 0.03 * Math.sin(t * 1.6 + i) * (1 - u) });
    ctx.restore();
    // grass where it has grown in
    const grown = lin(landedAt(i), landedAt(i) + 0.9, t);
    if (grown > 0) { const v = prng(1410 + i); for (let n = 0; n < 26; n++) { const gx = x + (n / 25 - 0.5) * w * 1.04; const gh = (0.02 + 0.026 * v()) * w * xo(grown); form(ctx, [[gx - 0.006 * w, y + 0.012 * w], [gx + (v() - 0.4) * 0.02 * w, y - gh], [gx + 0.007 * w, y + 0.012 * w]], n % 3 ? '#4f8a6a' : '#9fb86a'); } }
    const hit = t - landedAt(i);
    if (hit > 0 && hit < 0.7) { ring(ctx, x, y, w * (0.5 + 0.5 * xo(hit / 0.7)), Math.max(2, 0.05 * k), rgba('#fff0c0', 0.75 * (1 - hit / 0.7)), 0.09); for (let n = 0; n < 8; n++) { const side = n % 2 ? 1 : -1; form(ctx, (c) => c.arc(x + side * w * (0.42 + 0.26 * hit + 0.03 * n), y - w * 0.05 * hit * (1 + n % 3), w * 0.016 * (1 + 2 * hit), 0, 7), rgba('#f4d8a8', 0.4 * (1 - hit / 0.7))); } }
  };
  const person = ({ x, z, i, o, small = 1 }, n) => {
    const go = out(n);
    if (go <= 0) return;
    const [px, py] = S.pt(x, 0, z);
    const h = 1.75 * small * S.k(z);
    form(ctx, [[px - h * 0.1, py], [px + h * 0.1, py], [px - h * 0.5, py + h * 0.26], [px - h * 0.68, py + h * 0.23]], rgba('#2a1438', 0.4 * go));
    ctx.save(); ctx.globalAlpha *= Math.min(1, go * 2);
    little(ctx, `land ${n}`, px, py + 0.12 * h * (1 - xo(go)), h, 0.025 * Math.sin(t * 1.5 + n * 2), { ...folk(i), ...o, l: 0.4, r: 1, shade: 0.6 });
    ctx.restore();
  };
  // from the back to the front
  [...LANDED.map((item, i) => ({ z: item.z, draw: () => thing(item, i) })), ...PEOPLE.map((item, i) => ({ z: item.z, draw: () => person(item, i) }))].sort((a, b) => b.z - a.z).forEach(({ draw }) => draw());
}
/** The kite: the torn paycheck with two cords and a tail. Returns the point where the string is tied */
export function kite(ctx, x, y, w, t, { rot = -0.16, sway = 1, tail: tail0 = 0.5 } = {}) {
  const turn = rot + 0.06 * sway * Math.sin(t * 1.3);
  const C = paycheck({ x: x + 14 * sway * Math.sin(t * 0.9), y: y + 11 * sway * Math.sin(t * 1.7), w, rot: turn, wave: 0.02 * w, t: t * 2.6, torn: true, glow: 0.55, den: 1.3 });
  const tie = [C.x - 0.06 * w, C.y + 0.44 * w];
  for (const u of [0.12, 0.8]) thread(ctx, C.at(u), tie, { thick: Math.max(1.6, w * 0.0045) });
  // the tail, with bows
  const [ax, ay] = C.at(0.93, 0.6);
  const tail = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return [ax + w * tail0 * u, ay + w * ((0.5 - 0.48 * tail0) * u + 0.05 * Math.sin(u * 9 - t * 4.2) * u)]; });
  stroke(ctx, tail, '#fff0c4', Math.max(1.6, w * 0.005), { smooth: 40 });
  [2, 4, 6, 8].forEach((i) => { const [bx, by] = tail[i]; const b = w * 0.028; placed(ctx, bx, by, 1, Math.sin(t * 4 - i), (c) => form(c, [[0, 0], [-b, -b * 0.7], [-b, b * 0.7], [0, 0], [b, -b * 0.7], [b, b * 0.7]], i % 4 ? '#5fc8c4' : '#f0b83c')); });
  C.draw(ctx);
  return tie;
}
/** You sit on the box from the office, the string in your hand, the mug beside you. Feet at x, y, h = your height if you stood */
export function sitting(ctx, x, y, h, t, { steam = 1, look = 0 } = {}) {
  form(ctx, [[x - h * 0.3, y], [x + h * 0.42, y], [x - h * 0.2, y + h * 0.2], [x - h * 0.8, y + h * 0.17]], rgba('#2a1438', 0.42));
  officeSeat(ctx, x - 0.075 * h, y + 0.012 * h, 0.4 * h);
  held(ctx, '129k you at the end', t, h, (c, at) => personS(c, 0, 0, h, { t: at, ...WHO.you, sit: 1, arms: 'open', act: 0.75 + 0.05 * Math.sin(at * 1.3), nod: 0.45 + 0.08 * Math.sin(at * 0.8) + look, l: 0.5, r: 1, front: 0.5 }), 20, [-0.8 * h, -1.2 * h, 1.7 * h, 1.35 * h]);
  mug(ctx, x + 0.42 * h, y + 0.02 * h, 0.12 * h, { steam, t, den: 1.4 });
}
const officeSeat = (ctx, x, y, w) => ctx.drawImage(art('129k seat box', 420, 260, (c) => { form(c, rect(10, 20, 400, 236), '#a56c42', sh(430, -10, 120, 150, '#ffd096', 0.85), sh(-10, 270, 140, 110, '#4f2c30', 0.75)); form(c, rect(10, 8, 400, 30), '#c08a58', sh(430, 0, 100, 30, '#ffe2b0', 0.9)); form(c, (q) => q.roundRect(160, 112, 100, 28, 14), '#3a2028'); form(c, rect(196, 38, 28, 218), rgba('#e6c088', 0.4)); }, 1), x - w / 2, y - 0.6 * w, w, 0.62 * w);

// ── S.74, S.75 ──
const view = (t, s) => {
  const [x, h, d, yh] = kf(t, [
    [s.a - 0.7, [-0.9, 1.9, 7.6, 600]], [s.w('superintelligence') + 0.3, [-0.5, 2.5, 8.2, 540]], [s.w('everyone') + 0.2, [0.2, 3.4, 9.6, 480]], [s.w('this channel') - 0.1, [-0.35, 3.7, 10.0, 472], (u) => u], [s.r('S.75') - 0.1, [0.25, 4.1, 11.1, 462], (u) => u], [s.b + 0.7, [-0.3, 3.5, 9.9, 480], (u) => u],
  ]);
  return stage({ x, h, d, yh, f: F });
};
const touch = (s, i) => mix(s.w('to go so') + 0.1, s.w('everyone') + 0.15, [0.62, 0.4, 0.78, 0.2, 0.5, 0.0, 0.95, 0.3][i]);
const PLANK = { x: 1190, y: 700, w: 1120, h: 262 };
const plankFace = (c, w, h, under) => {
  form(c, rect(0, 0, w, h), under ? '#a87a58' : '#d9993c', sh(w, -20, w * 0.35, h * 0.8, under ? '#e8c094' : '#ffe6a0', 0.8), sh(-20, h + 20, w * 0.3, h * 0.4, under ? '#5a3a3c' : '#8a4a20', 0.55));
  Object.assign(c, { strokeStyle: rgba('#6a3a20', under ? 0.22 : 0.3), lineWidth: 2.6 });
  const v = prng(under ? 21 : 22);
  for (let i = 0; i < 9; i++) { const y = h * ((i + 0.5) / 9); c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + 16 * (v() - 0.5), w * 0.6, y + 20 * (v() - 0.5), w, y + 8 * (v() - 0.5)); c.stroke(); }
  for (const x of [26, w - 26]) for (const y of [26, h - 26]) form(c, (q) => q.arc(x, y, 8, 0, 7), rgba('#3a1c1c', 0.7));
};
export const boardArt = (under) => art(`129k board ${under}`, PLANK.w, PLANK.h, (c) => plankFace(c, PLANK.w, PLANK.h, under), 1.5);
const boardWords = (c, first, second) => {
  if (first > 0) type(c, 'SUBSCRIBE', PLANK.w / 2, 152 + 40 * (1 - first), { size: 172, align: 'center', color: '#3f1c12', a: Math.min(1, first * 1.5) });
  if (second > 0) type(c, 'WHILE YOU THINK IT OVER', PLANK.w / 2, 216, { size: 42, font: 'sans', weight: 700, sp: 7, align: 'center', color: '#5a2c18', a: second });
};
const plankAt = (t, s) => xo(lin(s.r('S.75') - 0.12, s.w('subscribe') + 0.2, t));
export function landShot(ctx, t, s) {
  const S = view(t, s);
  land(ctx, t, S, {
    down: (i) => { const at = touch(s, i); return 1 - (1 - lin(at - 1.5, at, t)) ** 1.6; }, landedAt: (i) => touch(s, i),
    lights: lin(s.w('superintelligence') - 0.1, s.w('to go so') + 0.2, t) * 1.0,
    out: (n) => lin(s.w('everyone') - 0.05 + 0.09 * n, s.w('everyone') + 0.4 + 0.09 * n, t),
  });
  // the kite is up there already, your string leads to it
  const [ex, ey] = S.pt(-4.3, 0, 0.4);
  const h = 2.15 * S.k(0.4);
  const rise = settle(s.a - 0.6, s.w('superintelligence') + 0.5, t);
  const shine = Math.exp(-2.2 * Math.max(0, t - s.w('this channel'))) * settle(s.w('this channel') - 0.3, s.w('this channel') + 0.02, t);
  if (shine > 0.02) glow(ctx, 1420, 250, 620, '#ffe6a0', 0.75 * shine);
  const tie = kite(ctx, mix(1330, 1450, rise), mix(330, 120, rise), mix(700, 560, rise), t);
  const grip = [ex + 0.19 * h, ey - 0.515 * h];
  stroke(ctx, [grip, [mix(grip[0], tie[0], 0.5) + 60, mix(grip[1], tie[1], 0.5) + 74 + 10 * Math.sin(t * 1.9)], tie], '#fff0c4', 3.4, { smooth: 50 });
  ctx.save(); ctx.translate(ex, ey); sitting(ctx, 0, 0, h, t); ctx.restore();
  motes(ctx, t, { x: 0, y: 200, w: 1920, h: 800, count: 30, seed: 41, a: 0.7 });
  nightfall(ctx, 1080, 500, 1500, 0.44, '#1c1a40');
  // what it is all for
  const gone = settle(s.r('S.75') - 0.3, s.r('S.75') + 0.1, t);
  if (gone < 1) { ctx.save(); ctx.globalAlpha *= 1 - gone; words(ctx, t, [{ w: 'EVERYONE', t: s.w('everyone') }], 110, 190, { size: 150, color: '#fff2cc' }); words(ctx, t, [{ w: 'GETS', t: s.w('gets') }, { w: 'THE', t: s.w('the time') }, { w: 'TIME', t: s.w('the time') + 0.12 }], 110, 322, { size: 150, color: '#fff2cc' }); ctx.restore(); }
  // one board of the floor comes up in front
  const up = plankAt(t, s);
  if (up > 0 && !landShot.gone) {
    const { x, y, w, h: ph } = PLANK;
    // it lies flat in the floor, tips up on its lower edge, leans over a little and stands
    placed(ctx, x, y + ph / 2 + 70 * (1 - up), 1, -0.012 + 0.006 * Math.sin(t * 1.6), (c) => {
      c.globalAlpha *= lin(0, 0.12, up);
      c.scale(mix(0.9, 1, Math.min(1, up)), mix(0.05, 1, up));
      c.translate(0, -ph / 2);
      form(c, rect(-w / 2 - 26, -ph / 2 + 34, w, ph + 6), rgba('#1c1030', 0.45));
      form(c, rect(-w / 2, ph / 2 - 2, w, 24), '#6a3a1c');
      c.translate(-w / 2, -ph / 2);
      c.drawImage(boardArt(false), 0, 0, w, ph);
      boardWords(c, xo(lin(s.w('subscribe') - 0.08, s.w('subscribe') + 0.3, t)), settle(s.w('while') - 0.08, s.w('it over') + 0.05, t));
    });
  }
}
export const plankBox = () => rect(PLANK.x - PLANK.w / 2, PLANK.y - PLANK.h / 2, PLANK.w, PLANK.h);
/** The board turns over on its long axis while the camera comes closer */
export const boardTurns = (ctx, { x, y, w, h }, share) => {
  const a = Math.PI * settle(0.08, 0.92, share);
  const flat = Math.abs(Math.cos(a));
  const under = a > Math.PI / 2;
  const lift = 90 * Math.sin(a);
  const deep = Math.sin(a) * w * 0.03;
  form(ctx, rect(x - w / 2 - 20, y - (h / 2) * flat + 40 + lift * 0.4, w, h * flat + 10), rgba('#1c1030', 0.4));
  form(ctx, rect(x - w / 2, y - lift + (h / 2) * flat - 2, w, deep + 4), '#6a3a1c');
  placed(ctx, x - w / 2, y - lift - (h / 2) * flat, 1, 0, (c) => { c.scale(w / PLANK.w, Math.max(0.004, (h / PLANK.h) * flat)); c.drawImage(boardArt(under), 0, 0, PLANK.w, PLANK.h); if (!under) boardWords(c, 1, 1); form(c, rect(0, 0, PLANK.w, PLANK.h), rgba('#2a1438', 0.4 * Math.sin(a))); });
};

// ── the end: a Monday morning with nothing to do ──
export const NOTE_END = { x: 1384, y: 682, w: 332 };
/** Fifteen seconds that hardly move. Free for the tiles of YouTube: x 120 to 800 and 1120 to 1800, y 130 to 512. Nothing that matters lies below 885 */
export function endShot(ctx, t, s) {
  const calm = lin(s.a, s.b, t);
  const S = stage({ x: 0.2, h: mix(3.1, 3.2, calm), d: mix(10.6, 10.9, calm), yh: 652, f: F });
  land(ctx, t * 0.55, S, { out: (n) => (n < 2 ? 0 : 1) });
  const tie = kite(ctx, 918, 190, 214, t * 0.55, { rot: -0.12, sway: 0.7, tail: 0.3 });
  const [x, y, h] = [800, 915, 330];
  const grip = [x + 0.19 * h, y - 0.515 * h];
  stroke(ctx, [grip, [mix(grip[0], tie[0], 0.5) + 26, mix(grip[1], tie[1], 0.5) + 40 + 5 * Math.sin(t)], tie], '#fff0c4', 3, { smooth: 40 });
  ctx.save(); ctx.translate(x, y); sitting(ctx, 0, 0, h, t * 0.6); ctx.restore();
  // the note hangs on a post
  const N = NOTE_END;
  form(ctx, [[N.x - 12, 934], [N.x + 12, 934], [N.x - 150, 1000], [N.x - 190, 992]], rgba('#2a1438', 0.4));
  form(ctx, rect(N.x - 13, N.y - 40, 26, 976 - N.y), '#7a5040', sh(N.x + 20, 0, N.x - 6, 0, '#ffd9a0', 0.8));
  if (!endShot.gone) pinNote(ctx, N.x, N.y, N.w, { t: t * 0.6 });
  motes(ctx, t * 0.6, { x: 0, y: 300, w: 1920, h: 700, count: 26, seed: 43, a: 0.6 });
  nightfall(ctx, 1040, 560, 1500, 0.4, '#1c1a40');
}
/** Where its note hangs, x, y of the pin and its width */
export const endNote = () => rect(NOTE_END.x - NOTE_END.w / 2, NOTE_END.y - 0.115 * NOTE_END.w, NOTE_END.w, 0.7 * NOTE_END.w);
