// S.59, S.60: the golden half of the question are the keys of a calculator. The outlined first half finds no key, and the display stays empty.
import { art, canvas, form, H, halo, lin, mix, mixHex, P, rgba, sh, type, widthOf, xo } from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { tick } from './s3b_parts.mjs';
import { placed, TONE, WHO } from './signs.mjs';
import { filmed, glow, ground, outlined, rect, settle, track } from './sb_parts.mjs';

const BODY = { x: 330, y: 36, w: 1260, h: 1120 };
const SCREEN = { x: 410, y: 96, w: 1100, h: 212 };
/** The seven words and the equals sign: x, y = upper left corner */
const KEYS = [['IF', 410, 356, 170], ['YOUR', 604, 356, 270], ['INCOME', 898, 356, 340], ['WERE', 1262, 356, 248], ['TAKEN', 410, 568, 330], ['CARE', 764, 568, 270], ['OF?', 1058, 568, 200], ['=', 1282, 568, 228]].map(([text, x, y, w]) => ({ text, x, y, w, h: 180 }));
const SIZE = 104;
/** The four words that fit no key: how far left of the middle they begin, baseline, turn */
const BIG = 300;
const FIRST = [['WHAT', 0, 548, -0.04], ['WOULD', 0, 534, 0.03], ['YOU', 1, 806, 0.03], ['DO', 1, 818, -0.02]];
const startOf = (ctx, i) => { const wide = (k) => widthOf(ctx, FIRST[k][0], { size: BIG }); const first = i < 2 ? 0 : 2; const all = wide(first) + 80 + wide(first + 1); return 960 - all / 2 + (i % 2 ? wide(first) + 80 : 0); };
const deskArt = () => art('129k calculator desk', 2300, 1500, (c) => {
  c.drawImage(ground('k calculator desk', 2300, 1500, [[1500, 420, 720, 1.4, 0.55]], { stops: [[0, '#17132e'], [0.35, '#3a2f5c'], [0.65, '#74507a'], [0.86, '#c98a72'], [1, '#ffd9a4']], low: 0.16, seed: 1201 }), 0, 0);
});
const bodyArt = () => art('129k calculator', BODY.w + 120, BODY.h + 60, (c) => {
  c.translate(60 - BODY.x, 20 - BODY.y);
  form(c, (q) => q.roundRect(BODY.x - 40, BODY.y + 34, BODY.w, BODY.h, 70), rgba('#0c0a20', 0.5));
  form(c, (q) => q.roundRect(BODY.x, BODY.y, BODY.w, BODY.h, 64), '#2b3570', sh(BODY.x + BODY.w + 40, BODY.y - 20, BODY.x + 760, BODY.y + 420, '#93a8ea', 0.8), sh(BODY.x - 30, BODY.y + BODY.h, BODY.x + 320, BODY.y + 640, '#10143a', 0.85));
  form(c, (q) => q.roundRect(SCREEN.x - 18, SCREEN.y - 18, SCREEN.w + 36, SCREEN.h + 36, 34), '#171c48', sh(0, SCREEN.y - 20, 0, SCREEN.y + 60, '#0a0c26', 0.8));
  form(c, (q) => q.roundRect(SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h, 20), '#31505c', sh(SCREEN.x + SCREEN.w, SCREEN.y, SCREEN.x + 500, SCREEN.y + 260, '#8fc4b4', 0.6), sh(0, SCREEN.y - 10, 0, SCREEN.y + 50, '#142838', 0.8));
  for (const { x, y, w, h } of KEYS) form(c, (q) => q.roundRect(x - 8, y - 6, w + 16, h + 26, 30), '#141a44');
  for (let i = 0; i < 6; i++) { const x = 410 + i * 186; form(c, (q) => q.roundRect(x - 8, 784, 186 - 8, 190, 30), '#141a44'); form(c, (q) => q.roundRect(x, 790, 162, 164, 26), '#4a5698', sh(x + 170, 780, x + 40, 900, '#b4c2f4', 0.7), sh(x, 960, x + 60, 860, '#1f2658', 0.7)); type(c, ['7', '8', '9', '4', '5', '6'][i], x + 81, 904, { size: 100, align: 'center', color: '#dfe6ff' }); }
}, 1);
const capArt = (key) => art(`129k key ${key.text}`, key.w + 20, key.h + 40, (c) => {
  c.translate(10, 10);
  form(c, (q) => q.roundRect(0, 14, key.w, key.h, 26), '#7a4316');
  form(c, (q) => q.roundRect(0, 0, key.w, key.h, 26), TONE.plank[0], sh(key.w + 20, -10, key.w * 0.3, key.h * 0.7, TONE.plank[1], 0.9), sh(-10, key.h + 10, key.w * 0.4, key.h * 0.4, TONE.plank[2], 0.6));
  form(c, (q) => q.roundRect(12, 10, key.w - 24, key.h - 30, 20), rgba('#fff0b8', 0.16));
}, 1);
const pressAt = (s) => s.w('calculator') + 0.28;
/** How deep key i is down */
const dip = (i, t, s) => { const at = i < 7 ? mix(s.w('do that'), s.w('calculator') + 0.12, i / 6.5) : pressAt(s); const u = t - at; return u < -0.09 ? 0 : u < 0 ? 1 + u / 0.09 : Math.exp(-u * (i < 7 ? 12 : 6)); };
export const calcShot = filmed(track((s) => [
  [s.a - 0.6, 960, 560, 0.98], [s.w('calculator') + 0.4, 990, 520, 1.05, (u) => u], [s.w('half') + 0.1, 960, 510, 0.98], [s.w("can't") + 0.2, 980, 560, 1.05, (u) => u], [s.b + 0.5, 1110, 680, 1.22],
]), (ctx, t, s) => {
  ctx.drawImage(deskArt(), -190, -210);
  ctx.drawImage(bodyArt(), BODY.x - 60, BODY.y - 20);
  const second = s.r('S.60');
  const dim = settle(second - 0.05, second + 0.45, t); // the gold is asked no longer
  // the display
  const wiped = lin(second - 0.05, second + 0.15, t);
  KEYS.slice(0, 7).forEach((key, i) => { const on = dip(i, t, s) > 0 || t > pressAt(s) ? lin(0, 0.14, t - mix(s.w('do that'), s.w('calculator') + 0.12, i / 6.5)) : 0; if (on > 0 && wiped < 1) form(ctx, (c) => c.roundRect(SCREEN.x + 40 + i * 112, SCREEN.y + 50, 92, SCREEN.h - 100, 14), rgba('#fff0b0', 0.92 * on * (1 - wiped)), sh(0, SCREEN.y + 170, 0, SCREEN.y + 60, '#f0b040', 0.7 * (1 - wiped))); });
  const solved = lin(pressAt(s), pressAt(s) + 0.3, t);
  if (solved > 0 && wiped < 1) { ctx.save(); ctx.globalAlpha *= 1 - wiped; glow(ctx, SCREEN.x + 940, SCREEN.y + 106, 260, P.g1, 0.8 * settle(0, 1, solved)); tick(ctx, SCREEN.x + 872, SCREEN.y + 40, 130, solved, '#fff6d0'); ctx.restore(); }
  const wrong = s.w("can't");
  if (dim > 0) { const blink = (t - second) % 0.62 < 0.36 ? 1 : 0; form(ctx, rect(SCREEN.x + 48, SCREEN.y + 48, 20, SCREEN.h - 96), rgba('#dff4d8', dim * (0.12 + 0.8 * blink))); }
  // the keys
  KEYS.forEach((key, i) => {
    const down = 15 * Math.min(1, dip(i, t, s));
    const bump = 9 * Math.exp(-9 * Math.max(0, t - wrong - 0.02 * i)) * (t > wrong ? Math.abs(Math.cos(30 * (t - wrong))) : 0);
    ctx.drawImage(capArt(key), key.x - 10, key.y - 10 + down + bump);
    if (down > 1) { ctx.save(); ctx.globalAlpha *= down / 15; halo(ctx, key.x + key.w / 2, key.y + 90, 190, P.g1, 0.8); ctx.restore(); }
    if (key.text === '=') for (const y of [66, 104]) form(ctx, (c) => c.roundRect(key.x + key.w / 2 - 50, key.y + y + down + bump - 8, 100, 20, 8), '#3a1d12');
    else type(ctx, key.text, key.x + key.w / 2, key.y + 124 + down + bump, { size: SIZE, align: 'center', color: '#3a1d12', a: calcShot.words ?? 1 });
  });
  if (dim > 0) form(ctx, (c) => { c.rect(-300, -300, 2600, 1800); c.roundRect(SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h, 20); }, null, (c) => { c.fillStyle = rgba('#141234', 0.87 * dim); c.fill('evenodd'); });
  // a finger takes the equals sign
  const comes = settle(s.w('do that') - 0.3, s.w('calculator') + 0.1, t) * (1 - settle(second - 0.12, second + 0.3, t));
  if (comes > 0) {
    const how = { look: WHO.you.look, side: 'right', pose: POSE.point, ...turnTo([-0.62, -0.78, 0.05], [0.1, 0.45, -1]), l: 0.4, r: 1, top: 0.7, shade: 0.7 };
    const size = 560;
    const own = handAt(0, 0, size, how);
    const to = [mix(1960, 1412, comes), mix(1240, 690, comes) - 34 * (1 - Math.min(1, dip(7, t, s)))];
    const at = [to[0] - own.index[0], to[1] - own.index[1]];
    ctx.save(); ctx.globalAlpha *= 0.4; form(ctx, (c) => c.ellipse(to[0] - 14, to[1] + 24, 60, 30, -0.7, 0, 7), '#141234'); ctx.restore();
    hand(ctx, ...at, size, { ...how, elbow: [at[0] + 820, at[1] + 900] });
  }
  // the first half: only outlines. They come down on the keys, fit nowhere and jump off again
  FIRST.forEach(([text, , y, rot], i) => {
    const x = startOf(ctx, i);
    const from = s.w('first') - 0.12 + 0.13 * i;
    const fall = lin(from, from + 0.42, t);
    if (fall <= 0) return;
    const u = Math.max(0, t - wrong - 0.05 * i);
    const hop = u > 0 ? -96 * Math.abs(Math.sin(Math.min(u, 0.9) / 0.3 * Math.PI)) * Math.exp(-3.4 * u) : 0;
    const float = 9 * Math.sin(t * 2.1 + i * 1.7);
    const swing = rot + 0.07 * Math.sin(u * 13 + i) * Math.exp(-3 * u) * (u > 0 ? 1 : 0);
    const near = 1 + 0.55 * (1 - xo(fall)); // out of our own hand onto the keys, so none crosses another
    const [cx, cy] = [x + widthOf(ctx, text, { size: BIG }) / 2, y - 0.35 * BIG];
    ctx.save(); ctx.globalAlpha *= Math.min(1, fall * 3); ctx.translate(cx, cy); ctx.scale(near, near); ctx.translate(-cx, -cy);
    placed(ctx, x, y + hop + float, 1, swing, (c) => {
      outlined(c, text, 10, 14, { size: BIG, width: 12, colour: '#0c0a24', a: 0.6 });
      outlined(c, text, 0, 0, { size: BIG, width: 7, colour: '#fff0d0' });
    });
    ctx.restore();
  });
}, () => [980, 520, 1420, 0.42, '#141234']);
/** The hole of the O in DO */
const [, measure] = canvas(8, 8);
const ring = (t) => {
  const [, , y, rot] = FIRST[3];
  const float = 9 * Math.sin(t * 2.1 + 5.1);
  const [dx, dy] = [widthOf(measure, 'D', { size: BIG }) + widthOf(measure, 'O', { size: BIG }) / 2, -0.35 * BIG];
  const [cx, cy] = [startOf(measure, 3) + dx - rot * dy, y + dy + rot * dx + float];
  return Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 2 * Math.PI; return [cx + 0.155 * BIG * Math.cos(a), cy + 0.325 * BIG * Math.sin(a)]; });
};
export const holeOfO = calcShot.on(ring);
/** The golden words between poster and keys. from = goldWords of the shot before */
export const wordsToKeys = (from) => (ctx, u, share, t, s, after) => {
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.2, u) * (1 - lin(0.86, 1, u));
  const cam = calcShot.cam(t, after);
  from(t, s).forEach(({ text, x, y, size, sp, low }, i) => {
    const key = KEYS[i];
    const own = widthOf(ctx, text, { size: SIZE });
    const [tx, ty] = [960 + (key.x + key.w / 2 - own / 2 - cam.at[0]) * cam.z, 540 + (key.y + 124 - cam.at[1]) * cam.z + H * (1 - share)];
    const now = Math.min(1, Math.max(0, (share - 0.02 * i) / 0.86)); const go = now * now * (3 - 2 * now);
    const z = mix(size, SIZE * cam.z, go);
    const at = [mix(x, tx, go), mix(y, ty, go) - 70 * Math.sin(Math.PI * go)];
    placed(ctx, ...at, 1, 0, (c) => {
      c.scale(1, mix(low, 1, go));
      const style = { size: z, sp: sp * (1 - go) };
      if (go < 1) type(c, text, 5, 7, { ...style, color: rgba('#141234', 0.6 * (1 - go)) });
      type(c, text, 0, 0, { ...style, color: mixHex('#ffe9a8', '#3a1d12', lin(0.75, 0.97, go)) });
    });
  });
  ctx.restore();
};
