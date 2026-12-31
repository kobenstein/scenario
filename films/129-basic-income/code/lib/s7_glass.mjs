// Ten shower doors (7.25 to 7.28): I say it into the telephone, and every pane says it again. In the last one stand the three who have listened.
import { art, canvas, form, H, halo, lin, mix, orb, osc, P, personF, q4, rgba, ring, s2, sh, spoken, type, W, withUnit, words } from '../../../../bausatz/index.mjs';
import { SHOWER, showerDoor, WHO } from './signs.mjs';
import { filmed, longShadow, rect, sleeveArm, track } from './s4_parts.mjs';
import { cord, receiver } from './s5b_parts.mjs';
import { ai, DUSK, ground, settle } from './s7_parts.mjs';

const EYE = 520;
const SHRINK = 0.8;
const SQUASH = 0.4;
const slim = 1 - 0.92 * SQUASH;
const DOORS = (() => { let x = 700; let w = 450; return Array.from({ length: 10 }, () => { const door = { x, w }; const next = w * SHRINK; x += ((w + next) / 2) * slim * 1.12; w = next; return door; }); })();
const LAST = DOORS.at(-1);
/** A door on its way along the rail: n = its place, the whole numbers are DOORS, larger ones lie further off */
const doorAt = (n) => { const w = 450 * SHRINK ** n; return { x: 700 + ((450 + 450 * SHRINK) / 2) * slim * 1.12 * ((1 - SHRINK ** n) / (1 - SHRINK)), w }; };
const END = LAST.x + 26; // everything in the hall runs to this point
const hallArt = () => art('129i shower hall', 2700, 1400, (c) => {
  c.drawImage(ground('shower hall', 2700, 1400, [[END + 300, EYE + 160, 520, 1.3, 0.62], [700, 500, 700, 1, 0.2]], { seed: 760, stops: [[0, '#050b1c'], [0.35, '#0e2736'], [0.7, '#2a6a6a'], [1, '#c9f0cc']] }), 0, 0);
  c.translate(300, 160);
  const line = (x, y, wide, colour) => form(c, [[x, y - wide], [END, EYE], [x, y + wide]], colour);
  form(c, [[END, EYE], [-300, 1130], [-300, 1300], [2400, 1300], [2400, 620]], '#0d2230', sh(END - 200, 1200, END - 60, EYE, '#5fa89c', 0.6));
  for (const y of [1200, 1420, 1800, 2600, 4200]) line(-300, y, 9, rgba('#8fd6c2', 0.16));
  for (const [y, wide] of [[-420, 30], [-900, 34]]) line(-300, y, wide, rgba('#050b1c', 0.7));
  for (const [x, wide] of [[-300, 14]]) line(x, 70, wide, '#4a7a90'); // the rail the doors hang on
}, 1);
const endArt = () => art('129i end of hall', 2040, 1160, (c) => {
  c.drawImage(ground('end of hall', 2040, 1160, [[760, 520, 620, 1.2, 0.62]], { seed: 761, stops: [[0, '#050b1c'], [0.35, '#0e2736'], [0.7, '#2a6a6a'], [1, '#c9f0cc']] }), 0, 0);
  form(c, [[-10, 980], [2060, 1010], [2060, 1200], [-10, 1200]], '#0f2c38', sh(700, 960, 740, 1160, '#5fa89c', 0.6));
}, 1);
/** Me with the receiver at my ear. x, y = my feet */
function caller(ctx, x, y, h, t, { nod = 0, turn = 0.5 } = {}) {
  const hold = [x + 0.088 * h, y - 0.862 * h];
  sleeveArm(ctx, [[x - 0.108 * h, y - 0.765 * h], [x - 0.142 * h, y - 0.6 * h], [x - 0.13 * h, y - 0.45 * h]], h, WHO.you.look, { lit: 0.4 });
  personF(ctx, x, y, h, { t, look: WHO.you.look, arms: 'none', turn, nod, l: 0.3, r: 1, shade: 0.7 });
  receiver(ctx, ...hold, 0.21 * h, Math.PI / 2 - 0.12);
  sleeveArm(ctx, [[x + 0.108 * h, y - 0.765 * h], [x + 0.205 * h, y - 0.66 * h], [hold[0] + 0.012 * h, hold[1] + 0.03 * h]], h, WHO.you.look, { lit: 0.18 });
}
const FRAMES = 10; // the reflections move in ten pictures
const mirrorArt = (k) => art(`129i mirror ${k}`, SHOWER.w, SHOWER.h, (c) => {
  form(c, rect(0, 0, SHOWER.w, SHOWER.h), '#123a48', sh(210, 780, 210, 100, '#0a1c30', 0.8));
  halo(c, 210, 330, 330, '#8fe0d0', 0.4);
  const u = (k / FRAMES) * 2 * Math.PI;
  caller(c, 200 + 5 * Math.sin(u), 960, 860, k * 0.3, { nod: 0.14 * Math.sin(u), turn: -0.45 });
}, 1);
const listenersArt = () => art('129i listeners wall', SHOWER.w, SHOWER.h, (c) => { form(c, rect(0, 0, SHOWER.w, SHOWER.h), '#0f3242', orb(210, 380, 420, '#7fd0c4', 0.75)); }, 2);
const SAY = [['call me', 'CALL ME'], ['when', 'WHEN'], ['the jobs', 'THE JOBS'], ['are gone', 'ARE GONE']];
/** What was said, written on a pane by breath: line for line, a little later in each pane */
function breath(ctx, door, i, t, s) {
  const late = 0.075 * i;
  const start = s.r('7.26');
  if (t < start) return;
  ctx.save();
  ctx.translate(door.x, EYE);
  ctx.scale((door.w / SHOWER.w) * slim, door.w / SHOWER.w);
  SAY.forEach(([from, text], row) => {
    const share = settle(s.w(from, from === 'when' ? 0 : 0) - 0.1 + late, s.w(from) + 0.24 + late, t);
    if (share <= 0) return;
    ctx.save();
    ctx.globalAlpha *= share * (1 - lin(s.r('7.27') - 0.25, s.r('7.27') + 0.1, t));
    type(ctx, text, -24, -190 + row * 112 + 26 * (1 - share), { size: 86, align: 'center', color: i % 2 ? '#d8fff0' : P.cream });
    ctx.restore();
  });
  ctx.restore();
}
/** The crack in the last pane, in shares of the screen: the bolt of the next picture runs along it */
export const CRACK = [[0.36, -0.03], [0.335, 0.13], [0.385, 0.25], [0.315, 0.43], [0.372, 0.56], [0.3, 0.8], [0.33, 1.03]];
const BIG = 7.6;
export const glassShot = filmed(track((s) => { const call = s.r('7.26'); const know = s.r('7.27'); return [
  [s.a - 0.7, 1010, 540, 0.86], [s.w('myself'), 960, 540, 0.96, (u) => u], [call - 0.2, 930, 535, 1.02, (u) => u], [call + 0.15, 1000, 530, 1.16], [know - 0.35, 1090, 525, 1.2, (u) => u],
  [s.w('us') + 0.1, LAST.x + 6, EYE, BIG * 0.97], [s.r('7.28') - 0.3, LAST.x + 7, EYE, BIG * 0.985, (u) => u], [s.r('7.28') + 0.25, LAST.x + 36, EYE, BIG], [s.b + 0.8, LAST.x + 36, EYE - 1, BIG * 1.05, (u) => u]]; }), (ctx, t, s) => {
  const know = s.r('7.27');
  const near = lin(know - 0.3, s.w('us'), t);
  const view = glassShot.cam(t, s);
  if (near < 0.75) ctx.drawImage(hallArt(), -300, -160);
  const hurt = s.w('hurt');
  if (near > 0.35) { // close to its end the hall is painted once more, or its grain would be as large as a coin
    const cam = view;
    ctx.save();
    ctx.globalAlpha *= lin(0.35, 0.75, near);
    ctx.translate(cam.at[0], cam.at[1]);
    ctx.scale(1 / cam.z, 1 / cam.z);
    ctx.drawImage(endArt(), -W / 2 - 60, -H / 2 - 40);
    ctx.restore();
  }
  for (let i = 9; i >= 0; i--) {
    const rolls = lin(s.a - 1.2 + 0.16 * i, s.a + 1.5 + 0.22 * i, t); // they come rolling out of the depth, one after the other
    const door = i === 9 ? DOORS[9] : doorAt(i + (9.4 - i) * (1 - s2(rolls)));
    if ((door.x + 0.5 * door.w * slim - view.at[0]) * view.z < -W / 2 - 20) continue;
    const last = i === 9;
    const swing = 0.012 * Math.sin(t * 1.3 + i) + 0.03 * ring(t - (s.a + 1.5 + 0.22 * i), 1.4, 2.5) * (rolls >= 1 ? 1 : 0);
    const h = (door.w * SHOWER.h) / SHOWER.w;
    form(ctx, rect(door.x - 0.1 * door.w, EYE - h / 2 - 0.09 * door.w, 0.03 * door.w, 0.1 * door.w), '#a9c4cc'); // hooks
    form(ctx, rect(door.x + 0.07 * door.w, EYE - h / 2 - 0.09 * door.w, 0.03 * door.w, 0.1 * door.w), '#a9c4cc');
    form(ctx, [[door.x - 0.3 * door.w, EYE + h / 2 + 0.1 * door.w], [door.x + 0.3 * door.w, EYE + h / 2 + 0.1 * door.w], [door.x + 0.12 * door.w, EYE + h / 2 + 0.24 * door.w], [door.x - 0.5 * door.w, EYE + h / 2 + 0.24 * door.w]], rgba('#8fd6c2', 0.13));
    const group = last && near > 0 ? listeners(t, s, near) : null;
    const draw = () => showerDoor(ctx, door.x, EYE, door.w, { squash: (SQUASH + swing) * (last ? 1 - 0.75 * near : 1), den: last ? 2 : Math.max(0.5, door.w > 200 ? 1.5 : 1), glow: last ? near : 0, behind: last && near > 0 ? (c) => c.drawImage(group, 0, 0, SHOWER.w, SHOWER.h) : (c) => c.drawImage(mirrorArt((((Math.floor(t * 9) + i * 3) % FRAMES) + FRAMES) % FRAMES), 0, 0) });
    if (last && near > 0) withUnit(3, draw); else draw();
    if (!last || near < 0.6) breath(ctx, door, i, t, s);
  }
  // me, on the telephone
  if (near < 0.9) {
    const talk = Math.sin(t * 7) * 0.12;
    cord(ctx, [255, 330], [-190, 820], 260, { turns: 20, size: 10, wide: 6, color: '#7fc8b0' });
    longShadow(ctx, 170, 1128, 900, -0.4, 0.05, DUSK.ink, 0.5);
    caller(ctx, 170, 1130, 980, t, { nod: talk, turn: 0.55 + 0.1 * Math.sin(t * 1.4) });
  }
  // the crack
  const crack = lin(hurt - 0.05, hurt + 0.14, t);
  if (crack > 0) {
    const cam = glassShot.cam(t, s);
    ctx.save();
    ctx.translate(cam.at[0], cam.at[1]);
    ctx.scale(1 / cam.z, 1 / cam.z);
    ctx.translate(-W / 2, -H / 2);
    drawCrack(ctx, crack, 1);
    ctx.restore();
  }
}, (t, s) => [mix(820, 640, lin(s.r('7.27'), s.w('us'), t)), 500, 1450, 0.45]);
/** Whoever stands behind the last pane */
let sheet = null; // painted fifteen times a second, the ribs show it nineteen times
let painted = null;
function listeners(t, s, near) {
  const den = 1.5;
  const [picture, c] = (sheet ??= canvas(SHOWER.w * den, SHOWER.h * den));
  const now = Math.floor(t * 15) / 15;
  const key = `${now} ${near.toFixed(3)}`;
  if (painted === key) return picture;
  painted = key;
  c.reset();
  c.scale(den, den);
  c.drawImage(listenersArt(), 0, 0, SHOWER.w, SHOWER.h);
  const flinch = ring(now - s.w('hurt'), 3, 5);
  const nodding = 0.1 * Math.sin(now * 5) * near;
  for (const [who, x, y, h, d] of [['claude', 106, 640, 440, 0], ['gemini', 314, 640, 440, 1.5], ['astra', 212, 812, 480, 0.7]]) ai(c, who, x + 8 * flinch * Math.sign(x - 212), y, h, { t: now + d, arms: 'pocket', nod: nodding, turn: 0.25 * Math.sin(now * 1.1 + d), tilt: 0.06 * osc(now, 1, d), l: 0.8, r: 0.8, glow: 0.7 });
  return picture;
}
export function drawCrack(ctx, share, a = 1, wide = 1) {
  const points = CRACK.map(([x, y]) => [x * W, y * H]);
  const until = share * (points.length - 1);
  const shown = points.slice(0, Math.floor(until) + 1);
  if (until < points.length - 1) { const i = Math.floor(until); const u = until - i; shown.push([mix(points[i][0], points[i + 1][0], u), mix(points[i][1], points[i + 1][1], u)]); }
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.lineJoin = 'miter';
  for (const [w, colour] of [[26 * wide, rgba('#9fe0ff', 0.25)], [13 * wide, rgba('#dff8ff', 0.6)], [5 * wide, '#ffffff']]) { ctx.lineWidth = w; ctx.strokeStyle = colour; ctx.beginPath(); shown.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.stroke(); }
  ctx.lineWidth = 3;
  shown.slice(1, -1).forEach(([x, y], i) => { const side = i % 2 ? 1 : -1; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + side * 90, y + 50); ctx.lineTo(x + side * 130, y + 130); ctx.moveTo(x, y); ctx.lineTo(x - side * 60, y + 90); ctx.stroke(); });
  ctx.restore();
}
/** 7.25 to 7.28 with its last words, which stand still on the screen */
export function shower(ctx, t, s) {
  glassShot(ctx, t, s);
  const list = spoken(s.T, 'It has', 'first', s.r('7.28') - 0.3);
  if (t < s.r('7.28') - 0.3) return;
  words(ctx, t, list.slice(0, 3), 1000, 430, { size: 150, color: P.cream });
  words(ctx, t, list.slice(3), 1000, 610, { size: 184, color: P.g1 });
}
/** The pane breaks along the crack, its halves go apart, and between them it flashes */
export const breaks = ({ lead = 0.35, dur = 0.95 } = {}) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    after(ctx);
    const share = q4(u);
    form(ctx, rect(0, 0, W, H), rgba('#f2fbff', 0.8 * (1 - lin(0, 0.55, u))));
    const points = CRACK.map(([x, y]) => [x * W, y * H]);
    for (const side of [-1, 1]) {
      const off = side * share * 1500;
      ctx.save();
      ctx.translate(off, 60 * share * side);
      ctx.beginPath();
      points.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.lineTo(side < 0 ? -60 : W + 60, H * 1.03);
      ctx.lineTo(side < 0 ? -60 : W + 60, -40);
      ctx.closePath();
      ctx.clip();
      before(ctx);
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.16, u) * (1 - lin(0.35, 0.75, u));
    drawCrack(ctx, 1, 1, 1 + 3 * share);
    ctx.restore();
    return undefined;
  },
});
