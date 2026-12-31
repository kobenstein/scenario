// Your hour zero at home: two taps close together, the third line runs on (4.04, 4.05), and what the envelope and the hooks in the hall say (4.06, 4.07).
import { art, bk, form, halo, lin, mix, osc, P, personT, q4, rgba, ring, sh, type, words, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, envelope, placed, stamp, TONE } from './signs.mjs';
import { enamelSign } from './s3b_parts.mjs';
import { COLD, filmed, fraction, INK, inside, longShadow, rect, settle, track } from './s4_parts.mjs';

// ── 4.04, 4.05 · two taps and a letter slot ──
const HALL = { w: 3000, floor: 880 };
const hallArt = () => art('129e hall', HALL.w, 1200, (c) => {
  form(c, rect(0, 0, HALL.w, HALL.floor), '#40577a', sh(2500, 200, 1500, 500, '#9db2c8', 0.75), sh(-60, 900, 700, 300, COLD.deep, 0.85));
  c.strokeStyle = rgba(COLD.ink, 0.28); // tiles up to the shoulder
  c.lineWidth = 3;
  for (let x = 0; x < 1500; x += 92) { c.beginPath(); c.moveTo(x, 420); c.lineTo(x, HALL.floor); c.stroke(); }
  for (let y = 420; y < HALL.floor; y += 92) { c.beginPath(); c.moveTo(0, y); c.lineTo(1500, y); c.stroke(); }
  form(c, rect(0, 404, 1500, 18), '#7f96b4', sh(0, 400, 0, 424, COLD.white, 0.7));
  form(c, rect(1500, 0, 1500, 640), null, sh(2300, -100, 2200, 640, '#c9d6e0', 0.35));
  form(c, rect(0, 846, HALL.w, 34), '#2b3d5c', sh(0, 840, 0, 870, COLD.fog, 0.6));
  form(c, rect(0, HALL.floor, HALL.w, 330), '#2a3b58', sh(2150, 860, 2100, 1100, '#a8b7c6', 0.6), sh(0, 1230, 0, 960, COLD.ink, 0.8));
  for (let i = -3; i < 22; i++) form(c, [[i * 150 + 90, HALL.floor], [i * 150 + 94, HALL.floor], [i * 150 - 80, 1200], [i * 150 - 90, 1200]], rgba(COLD.ink, 0.35));
}, 1);
const DOORWAY = { x: 1960, w: 430, top: 130 };
const frontDoor = (c) => { // 520 × 760
  form(c, rect(0, 0, 520, 760), '#20304e', sh(0, 0, 200, 100, COLD.mist, 0.6));
  form(c, rect(34, 34, 452, 726), '#355f74', sh(34, 0, 330, 420, '#9fd0d4', 0.7), sh(520, 780, 260, 440, COLD.ink, 0.75));
  for (const [y, h] of [[80, 190], [470, 230]]) for (const x of [84, 278]) form(c, rect(x, y, 158, h), '#2b5065', sh(x + 170, y + h, x + 60, y + 40, '#8cc2c8', 0.5));
  form(c, (q) => q.arc(438, 400, 17, 0, 7), TONE.brass[0], sh(420, 380, 444, 410, TONE.brass[1], 1));
};
/** A brass wheel to turn by hand */
const wheelArt = (c) => {
  c.translate(200, 200);
  form(c, (q) => { q.arc(0, 0, 186, 0, 7); q.closePath(); q.moveTo(146, 0); q.arc(0, 0, 146, 0, 7, true); q.closePath(); }, TONE.brass[0], sh(-180, -180, 20, 20, TONE.brass[1], 0.95), sh(180, 190, 20, 40, TONE.brass[2], 0.85));
  for (let i = 0; i < 5; i++) { c.save(); c.rotate((i * 2 * Math.PI) / 5); form(c, [[-15, 0], [15, 0], [20, -156], [-20, -156]], TONE.brass[0], sh(-20, 0, 6, 0, TONE.brass[1], 0.8), sh(26, 0, 4, 0, TONE.brass[2], 0.7)); c.restore(); }
  form(c, (q) => q.arc(0, 0, 46, 0, 7), TONE.brass[0], sh(-40, -40, 10, 10, TONE.brass[1], 1));
};
/** One straight pipe with a glass belly in which the gold runs. dir 'x' | 'y', r = half its thickness, run = seconds of flow, level 0..1 = how full */
function pipe(ctx, x0, y0, long, r, dir, glass, { run = 0, level = 1, drain = 0 } = {}) {
  ctx.save();
  ctx.translate(x0, y0);
  if (dir === 'y') { ctx.rotate(Math.PI / 2); }
  const lit = dir === 'y' ? 1 : -1;
  form(ctx, rect(0, -r, long, 2 * r), '#61789a', sh(0, lit * r * 1.1, 0, -lit * r * 0.2, COLD.white, 0.85), sh(0, -lit * r * 1.1, 0, lit * r * 0.1, COLD.ink, 0.8));
  for (const [from, to] of glass) {
    form(ctx, rect(from, -r * 0.82, to - from, r * 1.64), '#0f1a30', sh(0, -lit * r, 0, 0, '#22375a', 0.7));
    if (level > 0) inside(ctx, rect(from, -r * 0.82, to - from, r * 1.64), (c) => {
      const [a, b] = [mix(from, to, drain), to]; // it runs empty from the tap on
      const h = r * 1.64 * level;
      const base = dir === 'y' ? [-h / 2, h / 2] : [r * 0.82 - h, r * 0.82];
      form(c, (q) => { q.moveTo(a, base[1]); for (let x = a; x <= b; x += 18) q.lineTo(x, base[0] + 4 * Math.sin(x * 0.04 - run * 9)); q.lineTo(b, base[1]); q.closePath(); }, P.g3, sh(0, lit * r, 0, 0, P.g0, 0.85), sh(0, -lit * r, 0, 0, P.g4, 0.7));
      for (let i = 0; i < (to - from) / 34; i++) { const x = from + ((i * 47 + run * 260) % (to - from)); if (x > a) form(c, (q) => q.ellipse(x, base[0] + (0.2 + 0.6 * ((i * 0.37) % 1)) * h, 17, 3.4, 0, 0, 7), rgba(P.g0, 0.75)); }
    });
    form(ctx, rect(from, lit < 0 ? -r * 0.62 : r * 0.42, to - from, r * 0.16), rgba('#ffffff', 0.4));
    for (const x of [from - 12, to - 6]) form(ctx, rect(x, -r * 1.16, 18, r * 2.32), TONE.brass[0], sh(0, lit * r * 1.2, 0, -lit * r * 0.4, TONE.brass[1], 0.9));
  }
  ctx.restore();
}
const MAIN = { y: 306, r: 84, wheel: 560 };
const THIRD = { x: 1010, r: 34, wheel: 640 };
const HOME_YOU = { x: 1500, y: 952, h: 590 };
const MAT = { x: 2150, y: 950 };
const LETTER = { x: 2130, y: 968, w: 350 };
const FLAT = 0.42;
const pipesCam = track((s) => [[s.a - 0.6, 700, 520, 1.1], [s.a + 0.7, 730, 520, 1.1, (u) => u], [s.w('stop') + 0.35, 830, 540, 1.16, (u) => u], [s.w('stops', 0), 880, 560, 1.16, (u) => u], [s.w('payment') + 0.2, 1830, 590, 1.12], [s.b + 0.7, 1990, 660, 1.32, (u) => u]]);
export const pipesShot = filmed(pipesCam, (ctx, t, s) => {
  const [stop, stops, comes] = [s.w('stop') + 0.05, s.w('stops'), s.w('comes')];
  ctx.drawImage(hallArt(), -120, -40, HALL.w, 1200);
  const turn = q4(lin(stop - 0.45, stop + 0.25, t));
  const clunk = 4 * ring(t - stop - 0.2, 6, 7);
  // the main line, its branch and the sight glasses
  pipe(ctx, -160, MAIN.y, 1900, MAIN.r, 'x', [[330, 480], [1000, 1080]].map(([a, b]) => [a - 130, b - 60]).concat([[1330, 1560]]), { run: t - s.a + turn * 0.2, level: 0.86 * (1 - 0) });
  // everything behind the tap runs dry
  const dry = settle(stop - 0.05, stops - 0.4, t);
  if (dry > 0) for (const [a, b] of [[710, 860], [1170, 1400]]) inside(ctx, rect(a, MAIN.y - 69, b - a, 138), (c) => form(c, rect(a, MAIN.y - 70, (b - a), 140 * dry), '#0f1a30'));
  form(ctx, (q) => q.roundRect(1700, MAIN.y - 124, 46, 248, 16), TONE.brass[0], sh(0, MAIN.y - 130, 0, MAIN.y, TONE.brass[1], 0.9), sh(0, MAIN.y + 140, 0, MAIN.y + 20, TONE.brass[2], 0.8)); // here it goes into the flat
  pipe(ctx, THIRD.x, MAIN.y + 60, 640, THIRD.r, 'y', [[60, 170], [360, 500]], { run: (t - s.a) * 0.8, level: 1, drain: 0 });
  const dryThird = settle(stop + 0.1, stops + 0.05, t);
  if (dryThird > 0) for (const [a, b] of [[426, 536], [726, 866]]) inside(ctx, rect(THIRD.x - 28, a, 56, b - a), (c) => form(c, rect(THIRD.x - 28, a, 56, (b - a) * lin(a < 500 ? 0 : 0.35, a < 500 ? 0.6 : 1, dryThird)), '#0f1a30'));
  form(ctx, rect(THIRD.x - 60, MAIN.y + 50, 120, 46), TONE.brass[0], sh(0, MAIN.y + 40, 0, MAIN.y + 90, TONE.brass[1], 0.9));
  form(ctx, (q) => q.ellipse(THIRD.x, HALL.floor + 12, 74, 18, 0, 0, 7), COLD.ink);
  // both taps hang on one chain: whoever turns the first turns the second
  const [w1, w2] = [[MAIN.wheel, MAIN.y + 150], [THIRD.x, THIRD.wheel]];
  form(ctx, rect(w1[0] - 26, MAIN.y + 40, 52, 120), '#4b6286', sh(w1[0] - 30, 0, w1[0] + 10, 0, COLD.fog, 0.8));
  ctx.save();
  Object.assign(ctx, { strokeStyle: '#93a8c0', lineWidth: 7, lineCap: 'round' });
  ctx.setLineDash([12, 13]);
  ctx.lineDashOffset = -turn * 230;
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.moveTo(w1[0] + side * 10, w1[1] + side * 44); ctx.lineTo(w2[0] + side * 8, w2[1] + side * 34); ctx.stroke(); }
  ctx.restore();
  for (const [[x, y], r] of [[w1, 176], [w2, 104]]) { form(ctx, (q) => q.ellipse(x + 16, y + 20, r, r, 0, 0, 7), rgba(COLD.ink, 0.25)); placed(ctx, x + clunk, y, r / 200, 2.6 * turn + 0.02 * osc(t, 1), (c) => stamp(c, 'brass wheel', 400, 400, wheelArt, -200, -200, 1, 1)); }
  enamelSign(ctx, 226, 520, 340, 108, 'WAGES', { size: 84, base: '#1f3252', lit: '#7f9ab8', rot: 0.02 + 0.02 * ring(t - stop - 0.2, 3, 4) });
  placed(ctx, 1240, 700, 1, -0.015 + 0.02 * ring(t - stop - 0.25, 3, 4), (c) => {
    enamelSign(c, 0, 0, 340, 104, '', { base: '#1f3252', lit: '#7f9ab8' });
    fraction(c, '1', '3', -138, 24, 72, P.cream);
    type(c, 'PAID IN', -62, 24, { size: 66 });
  });
  // the door with its slot, and the letter that does not ask
  stamp(ctx, 'front door', 520, 760, frontDoor, DOORWAY.x - 60, 122, 1, 1.5);
  const slot = [DOORWAY.x + 200, 512];
  const push = settle(comes - 0.75, comes - 0.35, t);
  const drop = lin(comes - 0.35, comes + 0.08, t) ** 1.9;
  form(ctx, rect(slot[0] - 122, slot[1] - 20, 244, 40), COLD.ink);
  halo(ctx, slot[0], slot[1], 200, P.g2, 0.35 + 0.35 * push);
  form(ctx, [[MAT.x - 330, MAT.y - 40], [MAT.x + 330, MAT.y - 40], [MAT.x + 400, MAT.y + 76], [MAT.x - 400, MAT.y + 76]], '#5d5560', sh(MAT.x, MAT.y - 60, MAT.x, MAT.y + 50, '#b9a99c', 0.7), (c) => { c.fillStyle = rgba(COLD.ink, 0.3); for (let i = 0; i < 44; i++) c.fillRect(MAT.x - 420 + i * 20, MAT.y - 50, 5, 140); });
  if (push > 0 && drop <= 0) inside(ctx, rect(slot[0] - 200, slot[1] - 4, 400, 300), (c) => placed(c, slot[0], slot[1] - 76 + 80 * push, 1, 0, (q) => { q.scale(1, 0.5); envelope(q, 0, 0, 230, { den: 1.5 }); }));
  if (drop > 0) {
    const land = lin(0.75, 1, drop);
    form(ctx, (q) => q.ellipse(LETTER.x, LETTER.y + 14, 190 * drop, 40 * drop, 0, 0, 7), rgba(COLD.ink, 0.4 * drop));
    placed(ctx, mix(slot[0], LETTER.x, drop), mix(slot[1] + 4, LETTER.y - 6, drop), 1, 0.5 * Math.sin(drop * Math.PI) - 0.06 * drop, (c) => { c.scale(1, mix(0.5, 1, Math.sin(drop * Math.PI)) * (1 - land) + FLAT * land); envelope(c, 0, 0, mix(230, LETTER.w, drop), { den: 1.5 }); });
    const dust = lin(comes + 0.06, comes + 0.8, t);
    if (dust > 0 && dust < 1) for (const side of [-1, 1]) form(ctx, (q) => q.ellipse(LETTER.x + side * (190 + 120 * xo(dust)), LETTER.y + 10 - 26 * dust, 60 * (0.4 + dust), 16, 0, 0, 7), rgba(COLD.fog, 0.35 * (1 - dust)));
  }
  form(ctx, (q) => { q.roundRect(slot[0] - 134, slot[1] - 34, 268, 30, 8); }, TONE.brass[0], sh(0, slot[1] - 40, 0, slot[1] - 6, TONE.brass[1], 0.95));
  // you, who look from the taps to the door
  const look = lin(stops + 0.25, stops + 1.05, t);
  longShadow(ctx, HOME_YOU.x - 10, HOME_YOU.y, HOME_YOU.h, -0.75, 0.14, COLD.ink, 0.45);
  const who = { t, nod: 0.45 * (1 - look) - 0.2 * lin(comes - 0.3, comes, t), l: 0.35 + 0.4 * (1 - look), r: 0.3 + 0.7 * look, shade: 0.7 };
  if (look < 0.5) personT(ctx, HOME_YOU.x, HOME_YOU.y, HOME_YOU.h, { ...who, u: look * 2, side: -1 });
  else personT(ctx, HOME_YOU.x, HOME_YOU.y, HOME_YOU.h, { ...who, u: 1 - (look * 2 - 1), side: 1 });
}, [960, 480, 1350, 0.55]);
/** The letter on the mat */
export const letterOutline = pipesShot.on([[-0.5, -0.31], [0.5, -0.31], [0.5, 0.31], [-0.5, 0.31]].map(([x, y]) => [LETTER.x + x * LETTER.w, LETTER.y - 6 + y * LETTER.w * FLAT]));

// ── 4.06, 4.07 · no form, and what else hangs in the hall ──
const PAGE = { x: 1262, y: 572, w: 1120 };
const upArt = () => art('129e hall close', 2200, 2400, (c) => { // origin −140, −1250: the wall over the mat, very near
  form(c, rect(0, 0, 2200, 2130), '#3a4f70', sh(1500, 200, 700, 900, '#93a9c0', 0.75), sh(-60, 2300, 500, 1200, COLD.ink, 0.8));
  form(c, rect(0, 1980, 2200, 150), '#293b59', sh(0, 1970, 0, 2060, COLD.fog, 0.6));
  form(c, rect(0, 2130, 2200, 300), '#5a505c', sh(1300, 2110, 1300, 2280, '#c0ae9e', 0.7));
  for (let i = 0; i < 110; i++) form(c, rect(i * 21, 2140 + (i % 3) * 8, 6, 260), rgba(COLD.ink, 0.25));
  // the board with the hooks
  form(c, (q) => q.roundRect(470, 330, 1360, 130, 14), '#6d5650', sh(470, 320, 900, 440, '#d2b49a', 0.8), sh(1800, 480, 1200, 400, '#33283a', 0.8));
  for (const x of [700, 1130, 1580]) form(c, (q) => q.arc(x, 400, 20, 0, 7), TONE.brass[0], sh(x - 18, 382, x + 6, 410, TONE.brass[1], 1));
}, 1);
const CARD = { w: 400, h: 270 };
const plasticCard = (title, colours, seal) => (c) => {
  form(c, (q) => q.roundRect(6, 6, CARD.w - 12, CARD.h - 12, 24), colours[0], sh(-20, -20, 240, 170, colours[1], 0.85), sh(420, 300, 240, 150, colours[2], 0.8));
  form(c, (q) => q.roundRect(CARD.w / 2 - 34, 20, 68, 16, 8), COLD.ink);
  title.forEach((word, i) => type(c, word, 34, 112 + i * 64, { size: 60, color: colours[3] }));
  form(c, (q) => q.roundRect(324, 196, 40, 12, 3), colours[3]);
  form(c, (q) => q.roundRect(338, 182, 12, 40, 3), colours[3]);
  if (seal) form(c, rect(34, 208, 170, 8), rgba(colours[3], 0.5));
};
const questionForm = (c) => { // 380 × 520
  form(c, rect(0, 0, 380, 520), '#c3ced8', sh(-20, -20, 220, 260, '#f3f7f8', 0.9), sh(400, 540, 200, 300, '#66799a', 0.7));
  type(c, 'WHY?', 40, 128, { size: 118, color: INK });
  c.fillStyle = rgba(INK, 0.45);
  for (let i = 0; i < 7; i++) { c.fillRect(74, 190 + i * 44, 250 - (i % 3) * 60, 7); c.strokeStyle = rgba(INK, 0.6); c.lineWidth = 3; c.strokeRect(40, 180 + i * 44, 20, 20); }
};
export const quoteShot = filmed(track((s) => [[s.a - 0.6, 940, 600, 1.02], [s.a + 0.6, 940, 598, 1.02, (u) => u], [s.w('off') + 0.25, 1040, 566, 1.08, (u) => u], [s.w('health') + 0.1, 960, -640, 1.24], [s.b + 0.7, 980, -650, 1.44, (u) => u]]), (ctx, t, s) => {
  const [form1, off, goes, job, get, pub] = [s.w('no form'), s.we('laid off'), s.w('goes'), s.w('job'), s.w('you get'), s.w('public')];
  ctx.drawImage(upArt(), -140, -1250);
  // the letter leans on the wall
  form(ctx, [[PAGE.x - 540, 890], [PAGE.x + 590, 890], [PAGE.x + 700, 950], [PAGE.x - 460, 950]], rgba(COLD.ink, 0.5));
  halo(ctx, PAGE.x, PAGE.y, 1000, P.amber, 0.25);
  envelope(ctx, PAGE.x, PAGE.y - 60, PAGE.w, { face: true, rot: -0.012, den: 2 });
  const line = (from, to, map) => s.T.GW(from, to, s.a).map(({ w, s: at }, i) => ({ w: map?.[i] ?? w.replace(/["”“]/g, ''), t: at }));
  words(ctx, t, line('no form', 'why', { 0: '“no' }), PAGE.x - 486, 540, { size: 134, color: '#35264f', rot: 0 });
  words(ctx, t, line('you were', 'off', { 3: 'off”' }), PAGE.x - 486, 688, { size: 134, color: '#35264f' });
  type(ctx, 'GEMINI', PAGE.x - 480, 794, { size: 40, font: 'sans', weight: 700, sp: 8, color: '#3f63b8' });
  // Gemini sends the form with the question away
  const kick = lin(form1 + 0.05, form1 + 0.8, t);
  const fall = kick ** 1.7;
  placed(ctx, 250 - 190 * fall, 968, 1, -0.05 - 1.62 * fall, (c) => stamp(c, 'question form', 380, 520, questionForm, -190, -520, 1, 1.5));
  longShadow(ctx, 590, 966, 470, -0.7, 0.05, COLD.ink, 0.5);
  const turned = lin(form1 + 0.48, form1 + 0.76, t); // it turns round to us and on
  placed(ctx, 590 - 26 * Math.sin(Math.PI * lin(form1 - 0.25, form1 + 0.35, t)), 966, 1, 0, (c) => { c.scale(Math.max(0.12, Math.abs(Math.cos(Math.PI * turned))), 1); aiFigure(c, 0, 0, 600, { who: 'gemini', t, talk: lin(form1 - 0.1, form1, t) * (1 - lin(off, off + 0.3, t)), arms: 'hold', flip: turned < 0.5, raise: 0.25 + 0.6 * settle(form1 + 0.7, form1 + 1.1, t), turn: 0.2, tilt: 0.08 * Math.sin(t * 2), l: 0.4, r: 1 }); });
  // an umbrella and the keys to the flat hang there as well
  placed(ctx, 1440, -842, 1, 0.03 * Math.sin(t * 1.3), (c) => stamp(c, 'umbrella on the hook', 150, 640, (q) => { q.strokeStyle = '#8f6126'; q.lineWidth = 17; q.lineCap = 'round'; q.beginPath(); q.moveTo(75, 170); q.lineTo(75, 66); q.arc(48, 62, 27, 0, -Math.PI, true); q.stroke(); form(q, [[62, 160], [88, 160], [116, 540], [75, 632], [34, 540]], '#2f5a74', sh(20, 0, 86, 0, '#a9d0dc', 0.75), sh(130, 0, 80, 0, COLD.ink, 0.7)); form(q, rect(44, 380, 62, 16), COLD.fog); }, -48, -34, 1, 2));
  placed(ctx, 560, -842, 1, 0.05 * Math.sin(t * 1.9 + 2), (c) => stamp(c, 'keys on the hook', 120, 260, (q) => { q.strokeStyle = TONE.steel[0]; q.lineWidth = 7; q.beginPath(); q.arc(60, 46, 34, 0, 7); q.stroke(); for (const [r, col] of [[0.25, TONE.steel], [-0.3, TONE.brass]]) { q.save(); q.translate(60, 78); q.rotate(r); form(q, (g) => g.arc(0, 26, 24, 0, 7), col[0], sh(-24, 0, 10, 30, col[1], 0.9)); form(q, rect(-7, 44, 14, 110), col[0], sh(-8, 0, 4, 0, col[1], 0.9)); for (const y of [118, 138]) form(q, rect(6, y, 17, 10), col[0]); q.restore(); } }, -60, -12, 1, 2));
  // the hooks: the badge goes, and it takes the insurance with it
  const gone = Math.max(0, t - job - 0.02);
  const tug = settle(goes - 0.1, job, t);
  const swing = (phase, more = 0) => 0.05 * Math.sin(t * 1.7 + phase) + more;
  const shadow = (x, y) => form(ctx, (q) => q.roundRect(x - 186, y + 34, 400, 266, 24), rgba(COLD.ink, 0.35));
  shadow(990, -790);
  placed(ctx, 990, -842, 1, swing(1, 0) * 0.5 + 0.06 * ring(gone, 1.4, 1.6), (c) => stamp(c, 'public plan', CARD.w, CARD.h, plasticCard(['PUBLIC', 'PLAN'], ['#d79f38', '#fff0b4', '#8a5422', '#33264c']), -200, -8, mix(1, 1.18, bk(lin(pub - 0.2, pub + 0.25, t))), 2));
  placed(ctx, 990 + 260 * gone * 0.35, -842 + 40 * tug + 1700 * gone ** 2, 1, swing(1) * 0.5 + 0.16 * tug + 1.3 * gone, (c) => stamp(c, 'health insurance', CARD.w, CARD.h, plasticCard(['HEALTH', 'INSURANCE'], ['#7f97b6', '#f0f6f8', '#3d5273', '#182642'], true), -200 - 14, 0, 1.12, 2));
  const [bx, by] = [560 + 90 * tug + 200 * gone, -842 + 90 * tug + 1900 * gone ** 2];
  placed(ctx, 0, 0, 1, 0, (c) => { Object.assign(c, { strokeStyle: '#3a74a8', lineWidth: 11, lineCap: 'round' }); c.beginPath(); c.moveTo(560 + 500 * gone, -842 + 1500 * gone ** 2 - 20 * (gone > 0)); c.quadraticCurveTo(mix(600, 800, tug), -760 + 1700 * gone ** 2, 840 + 240 * gone, -780 + 40 * tug + 1700 * gone ** 2); c.stroke(); });
  placed(ctx, bx, by, 1, swing(0) + 0.3 * tug + 2 * gone, (c) => stamp(c, 'job badge', 240, 330, (q) => { form(q, (g) => g.roundRect(6, 6, 228, 318, 22), '#dfe7ee', sh(-10, -10, 120, 150, '#ffffff', 0.9), sh(250, 340, 120, 190, '#6f86a8', 0.8)); form(q, rect(6, 44, 228, 54), '#3a74a8'); type(q, 'JOB', 120, 90, { size: 54, font: 'sans', weight: 800, sp: 8, align: 'center', color: '#ffffff' }); form(q, (g) => g.arc(120, 184, 46, 0, 7), P.coat, sh(70, 130, 130, 200, P.coatLit, 0.9)); form(q, rect(50, 256, 140, 12), INK); form(q, rect(74, 284, 92, 10), rgba(INK, 0.5)); }, -120, -4, 1, 2));
}, (t, s) => [960, 500, 1350, 0.5]);
export const publicCard = quoteShot.on(rect(790, -850, 470, 320));
