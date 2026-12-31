// Social Security climbs after the prices (5.89), up to a year behind (5.90). The three push the gap shut (5.91), and from now on both step up on the same day (5.92). One long flight of golden steps.
import { art, form, halo, kf, lin, mix, P, personF, rgba, s2, sh, type, words, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, envelope, figureOf, placed, TONE, WHO } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { dashed, INK, lit, PRINT, turnInto } from './s5c_parts.mjs';

const STEP = { w: 400, h: 180 };
const COUNT = 15;
const at = (n) => [(n + 0.5) * STEP.w, -n * STEP.h];
const TALL = 440;
/** Somebody climbs: list = [[second, step], …]. Between two steps one hop each */
const climb = (t, list) => { const n = kf(t, list.map(([time, step], i) => (i ? [time, step, (u) => s2(u)] : [time, step]))); const part = n - Math.floor(n); return { n, x: (n + 0.5) * STEP.w, y: -(Math.floor(n) + s2(lin(0.05, 0.6, part))) * STEP.h - 46 * Math.sin(Math.PI * part) * (part > 0 ? 1 : 0) }; };

const wallArt = () => lit('steps wall', 7200, 4000, [[1500, 2700, 700, 1.3, 0.42], [2700, 1900, 800, 1.3, 0.55], [4000, 1200, 760, 1.3, 0.6]], { stops: [[0, '#0d1238'], [0.3, '#22265e'], [0.6, '#5b4a72'], [0.85, '#c08a62'], [1, '#f6cf8e']], seed: 891, den: 0.5 });
const stairArt = () => art('129g stairs', COUNT * STEP.w, COUNT * STEP.h + 700, (c) => {
  c.translate(0, COUNT * STEP.h);
  for (let n = COUNT - 1; n >= -1; n--) {
    const [x, y] = [n * STEP.w, -n * STEP.h];
    form(c, rect(x, y, STEP.w + 2, 700), '#7a4c2e', sh(0, y - 10, 0, y + STEP.h, '#e9b060', 0.75), sh(0, y + 660, 0, y + STEP.h, '#24183c', 0.85));
    for (let i = 1; i < 13; i++) form(c, rect(x + i * 31, y + 34, 5, STEP.h - 40), rgba('#4a2c2a', 0.35));
    form(c, rect(x - 14, y, STEP.w + 16, 32), P.g3, sh(0, y - 4, 0, y + 24, P.g0, 0.95));
    form(c, rect(x - 14, y + 32, STEP.w + 16, 8), rgba(INK, 0.5));
  }
}, 1);
const cart = (c) => { // origin between its wheels
  form(c, (q) => q.roundRect(-64, -330, 110, 150, 12), '#d9b98a', sh(-70, -340, 30, -240, '#fff4d8', 0.8));
  form(c, (q) => q.roundRect(20, -300, 90, 130, 12), '#4f7a5a', sh(10, -310, 80, -230, '#d3f0c0', 0.8));
  form(c, (q) => q.ellipse(-90, -232, 40, 52, 0.3, 0, 7), '#c9774a', sh(-130, -280, -80, -220, '#ffd9a8', 0.8));
  Object.assign(c, { strokeStyle: '#c9d4f4', lineWidth: 11, lineCap: 'round', lineJoin: 'round' });
  c.beginPath(); c.moveTo(-190, -300); c.lineTo(-150, -290); c.lineTo(-112, -92); c.lineTo(120, -92); c.lineTo(160, -236); c.lineTo(-138, -236); c.stroke();
  c.lineWidth = 6; c.beginPath(); for (let i = 0; i < 6; i++) { c.moveTo(-90 + i * 42, -232); c.lineTo(-80 + i * 36, -96); } c.moveTo(-128, -166); c.lineTo(140, -166); c.stroke();
  for (const x of [-86, 96]) { form(c, (q) => q.arc(x, -26, 26, 0, 7), '#141036'); form(c, (q) => q.arc(x, -26, 13, 0, 7), '#c9d4f4'); }
};
const pair = (ctx, { x, y }, t, moving, faint = 1) => {
  form(ctx, (c) => c.ellipse(x, y + 4, 150, 14, 0, 0, 7), rgba(INK, 0.35 * faint));
  const walk = { ph: t * 1.4, amp: 0.8 * moving, l: 0.6, r: 0.9, shade: 0.55 };
  personF(ctx, x + 72, y, TALL, { t: t + 2, ...WHO.grandpa, turn: 0.45, ...walk, arms: 'down' });
  personF(ctx, x - 72, y, TALL * 0.95, { t, ...WHO.grandma, turn: 0.45, ...walk, ph: walk.ph + 0.3, arms: 'down' });
  envelope(ctx, x, y - 205, 250, { face: true, den: 1.5, rot: -0.02 });
  placed(ctx, x, y - 205, 1, -0.02, (c) => ['SOCIAL', 'SECURITY'].forEach((word, i) => type(c, word, -8, i ? 46 : 2, { size: 52, align: 'center', color: '#35264f' })));
};
const times = (s) => ({
  cart: [[s.a - 0.7, 3], [s.w('prices') + 0.1, 3], [s.w('go up') + 0.35, 4], [s.r('5.92') + 0.1, 4], [s.w('sales tax') + 0.5, 8]],
  pair: [[s.a - 0.7, 0], [s.w('goes up') - 0.15, 0], [s.w('goes up') + 0.45, 1], [s.w('wait') - 0.05, 1], [s.w('wait') + 0.55, 3], [s.w('goes up', 1) - 0.12, 3], [s.w('with it') + 0.1, 4]],
});
export const stepsShot = filmed(track((s) => [
  [s.a - 0.7, 780, -500, 0.9], [s.w('goes up') + 0.4, 960, -512, 0.9, (u) => u], [s.w('go up') + 0.3, 1240, -696, 0.9], [s.w('catch up') + 0.3, 1215, -694, 0.92, (u) => u], [s.w('wait') + 0.2, 1240, -640, 0.93], [s.r('5.92') + 0.1, 1330, -690, 0.94, (u) => u], [s.w('begins') + 0.1, 1800, -930, 1.03], [s.w('with it') + 0.15, 1810, -860, 1.08, (u) => u], [s.b + 0.7, 1820, -855, 1.16, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(wallArt(), -900, -3400, 7200, 4000);
  for (let i = 0; i < 15; i++) { const x = -700 + i * 460; form(ctx, rect(x, -3400, 40, 3900), rgba(INK, 0.28), sh(x - 8, 0, x + 26, 0, '#e8b27c', 0.14)); } // posts of the hall
  ctx.drawImage(stairArt(), 0, -COUNT * STEP.h);
  // what goes first
  const goods = climb(t, times(s).cart);
  const two = climb(t, times(s).pair);
  const jolt = goods.n % 1 > 0.02 ? 0.05 * Math.sin(t * 17) : 0;
  form(ctx, (c) => c.ellipse(goods.x, goods.y + 4, 150, 13, 0, 0, 7), rgba(INK, 0.35));
  placed(ctx, goods.x, goods.y, 1.12, jolt, cart);
  placed(ctx, goods.x + 24, goods.y - 420, 1, 0.03 * Math.sin(t * 2) + jolt, (c) => {
    form(c, [[-170, -52], [130, -52], [170, 0], [130, 52], [-170, 52]], '#b06a2a', sh(-180, -60, 40, 40, '#ffd98c', 0.8));
    form(c, (q) => q.arc(138, 0, 10, 0, 7), INK);
    type(c, 'PRICES', -20, 24, { size: 72, align: 'center', color: P.cream });
  });
  // what lies between the two
  const wait = settle(s.w('takes') - 0.1, s.w('takes') + 0.3, t) * (1 - settle(s.w('wait') - 0.1, s.w('wait') + 0.25, t));
  if (wait > 0) {
    for (const n of [2, 3]) { const [x, y] = at(n); dashed(ctx, rect(x - 150, y - 300 * wait, 300, 296 * wait), { a: wait, t, color: P.g0, width: 6 }); }
    words(ctx, t, [{ w: 'UP', t: s.w('up to') }, { w: 'TO', t: s.w('to a year') }], at(2)[0], at(2)[1] - 118, { size: 104, align: 'center', a: wait });
    words(ctx, t, [{ w: 'A', t: s.w('a year') }, { w: 'YEAR', t: s.w('year') }], at(3)[0], at(3)[1] - 118, { size: 104, align: 'center', a: wait });
  }
  // the three with their board push from below
  const come = settle(s.r('5.91') - 0.35, s.w('wait') - 0.02, t);
  const back = settle(s.w('on the day') + 0.3, s.w('sales tax') + 0.5, t);
  if (come > 0 && back < 1) {
    const lead = two.n - 0.98 - 1.5 * (1 - come) - 2.6 * back;
    const moving = 1 - settle(s.w('wait') + 0.35, s.w('wait') + 0.6, t) * (1 - settle(s.w('on the day') + 0.2, s.w('on the day') + 0.45, t));
    ['gemini', 'astra', 'claude'].forEach((who, i) => {
      const n = lead - i * 0.72;
      const [x, y] = [(n + 0.5) * STEP.w, -Math.max(-1, mix(Math.floor(n + 0.5), n, moving)) * STEP.h]; // on their step, on the slope while they climb
      aiFigure(ctx, x, y + 2, 430, { who: figureOf(who), t: t + i, arms: 'carry', ph: t * 1.8 + i * 0.3, amp: 0.8, lean: 26 * (1 - back), turn: 0.6 * (1 - 2 * back), glow: 0.6 });
    });
    const slope = -STEP.h / STEP.w;
    const [x0, x1] = [(lead - 1.5 + 0.5) * STEP.w, (lead + 0.5) * STEP.w + 270];
    const y = (x) => (x - STEP.w * 0.5) * slope - 210;
    form(ctx, [[x0, y(x0)], [x1, y(x1)], [x1, y(x1) + 50], [x0, y(x0) + 50]], '#d79f38', sh(0, y(x1) - 10, 40, y(x0) + 60, '#fbdc84', 0.8));
  }
  // the sales tax lands on the step where it begins
  const land = lin(s.w('sales tax') - 0.25, s.w('begins') + 0.02, t);
  if (land > 0) {
    const [sx, sy] = at(4);
    const after = Math.max(0, t - s.w('begins') - 0.02);
    const y = sy - 900 * (1 - land ** 2) - 14 * Math.abs(Math.sin(after * 14)) * Math.exp(-6 * after);
    placed(ctx, sx + 122, y, 1, 0.1 * (1 - land), taxRoll);
  }
  if (!stepsShot.gone) pair(ctx, two.n > 3 ? { ...two, x: mix(two.x, at(4)[0] - 104, s2(lin(3, 4, two.n))) } : two, t, Math.min(1, 6 * (two.n % 1)));
  // the day both begin
  const same = lin(s.w('goes up with') + 0.25, s.w('with it') + 0.25, t);
  if (same > 0) { const [x, y] = at(4); halo(ctx, x, y + 90, 420, P.g1, 0.6 * same, { flat: 0.5 }); placed(ctx, x, y + 146, mix(1.25, 1, xo(same)), 0, (c) => type(c, 'SAME DAY', 0, 0, { size: 92, align: 'center', color: '#fff3dc', a: Math.min(1, same * 2) })); }
}, [960, 560, 1500, 0.5, INK]);
/** A roll of receipt that hangs out its sentence, origin at its foot */
const taxRoll = (c) => {
  form(c, rect(-78, -400, 156, 400), TONE.paper[0], sh(-90, 0, 30, 0, '#fff8e4', 0.9), sh(96, 0, 20, 0, '#8d7090', 0.7));
  form(c, (q) => q.ellipse(0, -400, 78, 24, 0, 0, 7), '#fff8e4', sh(-60, -420, 60, -380, '#b79f8c', 0.5));
  form(c, (q) => q.ellipse(0, -400, 24, 8, 0, 0, 7), '#5a4256');
  type(c, 'SALES', 0, -256, { size: 60, align: 'center', color: '#a8501f' });
  type(c, 'TAX', 0, -190, { size: 60, align: 'center', color: '#a8501f' });
  for (let i = 0; i < 4; i++) form(c, rect(-52, -144 + i * 32, [104, 70, 92, 58][i], 11), rgba(PRINT, 0.45));
};
/** The pile of boards is laid up as the flight of steps */
export const pileToSteps = (pile) => turnInto({
  from: pile, lead: 0.5, dur: 1.2, fit: 'w', fade: [0.1, 0.8], hide: [],
  to: (t, s) => [stepsShot.on([[2 * STEP.w, -2 * STEP.h], [3 * STEP.w, -2 * STEP.h], [3 * STEP.w, -2 * STEP.h + 32], [2 * STEP.w, -2 * STEP.h + 32]])(t, s)],
  paint: (ctx, outline) => { const [[x0, y0], , [x1, y1]] = outline; form(ctx, outline, '#d79f38', sh(x0 - 10, y0 - 10, mix(x0, x1, 0.5), y1, '#fbdc84', 0.9)); },
});
/** Between the feet of the two on the last step, and how tall they are */
export const pairOnStep = (t, s) => { const [x, y] = at(4); const [foot, head] = stepsShot.on([[x - 104, y], [x - 104, y - TALL]])(t, s); return [...foot, foot[1] - head[1]]; };
