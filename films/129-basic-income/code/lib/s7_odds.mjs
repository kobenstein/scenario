// The odds: three boards with a hundred paper rolls each (7.01 to 7.04), and the paid bill that the three turn their backs on (7.05 to 7.07).
import { art, form, halo, H, lin, mix, orb, P, personF, personS, q4, rgba, ring, s2, sh, spoken, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { chances, clipboard, clipPoint, placed, stamp, TONE, WHO } from './signs.mjs';
import { filmed, longShadow, rect, track } from './s4_parts.mjs';
import { tick } from './s3b_parts.mjs';
import { ai, DUSK, glow, ground, held, nameOf, settle } from './s7_parts.mjs';

// ── 7.01 to 7.04 · a hundred rolls, two of them shine ──
const UNIT = 1640; // from one board to the next
const FLOOR = 952;
const BOARD = { x: 470, y: 96, w: 780, step: 70, r: 25 };
const wallArt = () => ground('raffle wall', 5600, 1300, [[900, 560, 620, 1.3, 0.42], [2540, 560, 620, 1.3, 0.42], [4180, 560, 620, 1.3, 0.42]], { seed: 701, den: 0.75 });
const panels = () => art('129i raffle panels', 5600, 1300, (c) => {
  for (let i = 0; i < 26; i++) { const x = i * 220; form(c, rect(x, 0, 5, 1060), rgba(DUSK.ink, 0.4)); form(c, rect(x + 5, 0, 3, 1060), rgba(DUSK.mint, 0.12)); }
  form(c, rect(0, 858, 5600, 16), '#2f6a56', sh(0, 854, 0, 876, DUSK.mint, 0.5));
  form(c, rect(0, 1112, 5600, 200), '#1a1c38', sh(0, 1100, 0, 1230, '#7d6a52', 0.75));
  form(c, rect(0, 1082, 5600, 32), '#143a34', sh(0, 1078, 0, 1110, DUSK.mint, 0.45));
}, 0.75);
/** One paper roll in its hole, seen from the front */
const rollArt = (won) => (c) => {
  const [base, lit, dark] = won ? [P.g1, P.g0, P.g3] : ['#cdbfa8', '#fff3da', '#6f6280'];
  form(c, (q) => q.arc(40, 43, 34, 0, 7), rgba('#1d1020', 0.75));
  form(c, (q) => q.arc(40, 40, 27, 0, 7), base, orb(32, 30, 34, lit, 0.95), sh(70, 74, 40, 40, dark, 0.7));
  c.strokeStyle = rgba(won ? '#8a5a1c' : '#5a4a68', 0.8);
  c.lineWidth = 2.6;
  c.beginPath();
  for (let i = 0; i <= 60; i++) { const a = i * 0.29; const r = 23 - i * 0.34; c.lineTo(40 + Math.cos(a) * r, 40 + Math.sin(a) * r); }
  c.stroke();
};
const boardArt = (c) => {
  const [base, lit, dark] = TONE.board;
  form(c, (q) => q.roundRect(16, 22, BOARD.w, BOARD.w, 20), rgba('#050818', 0.55));
  form(c, (q) => q.roundRect(0, 0, BOARD.w, BOARD.w, 20), base, sh(-40, -40, 420, 420, lit, 0.9), sh(840, 860, 420, 420, dark, 0.85));
  const v = chances(702, 160);
  c.fillStyle = rgba('#2a1626', 0.28);
  for (let i = 0; i < 80; i++) c.fillRect(20 + 720 * v[i], 16 + 745 * v[i + 80], 60, 2.4);
  for (let i = 0; i < 100; i++) stamp(c, 'raffle roll', 80, 80, rollArt(false), 35 + (i % 10) * BOARD.step, 35 + Math.floor(i / 10) * BOARD.step, 1, 2);
};
/** Which rolls shine, and which one of Gemini's goes out again: less than five */
const ODDS = [
  { who: 'claude', won: [42, 35], big: '2%', from: 'two percent', nth: 0 },
  { who: 'astra', won: [31, 54], big: '2%', from: 'two percent', nth: 1 },
  { who: 'gemini', won: [41, 33, 64, 26], out: 57, big: '5%', small: 'LESS THAN', from: 'less than', nth: 0 },
];
const rollAt = (unit, i) => [unit * UNIT + BOARD.x + 75 + (i % 10) * BOARD.step, BOARD.y + 75 + Math.floor(i / 10) * BOARD.step];
const NOSE = { unit: 2, x: 2 * UNIT + 430, h: 1500 };
export const oddsShot = filmed(track((s) => [
  [s.a - 0.5, 1010, 545, 1.34], [s.w('two percent') + 0.1, 960, 520, 1.03], [s.r('7.02') - 0.3, 985, 520, 1.03, (u) => u], [s.w('two percent', 1) - 0.1, UNIT + 945, 520, 1.03], [s.r('7.03') - 0.25, UNIT + 975, 520, 1.03, (u) => u],
  [s.w('less') - 0.1, 2 * UNIT + 945, 520, 1.03], [s.r('7.04') - 0.15, 2 * UNIT + 965, 520, 1.05, (u) => u], [s.w('read that') + 0.35, 2 * UNIT + 676, 470, 1.62], [s.b + 0.7, 2 * UNIT + 706, 470, 1.8, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(wallArt(), -160, -110, 5600, 1300);
  ctx.drawImage(panels(), -160, -110, 5600, 1300);
  ODDS.forEach(({ who, won, out, big, small, from, nth }, unit) => {
    const left = unit * UNIT;
    const said = s.w(from, nth);
    const x = left + BOARD.x;
    if (!oddsShot.gone || unit !== 2) stamp(ctx, 'raffle board', BOARD.w + 20, BOARD.w + 26, boardArt, x, BOARD.y, 1, 1.5);
    const lit = [...won, ...(out === undefined ? [] : [out])];
    lit.forEach((i, k) => {
      const come = xo(lin(said - 0.12 + 0.16 * k, said + 0.35 + 0.16 * k, t));
      const goes = i === out ? 1 - settle(s.w('five') + 0.05, s.w('five') + 0.45, t) : 1;
      if (come <= 0 || goes <= 0 || (oddsShot.gone && unit === 2)) return;
      const [rx, ry] = rollAt(unit, i);
      halo(ctx, rx, ry, 190 * come, P.g1, 0.75 * goes * (1 + 0.08 * Math.sin(t * 3 + k)));
      ctx.save();
      ctx.globalAlpha *= goes;
      stamp(ctx, 'raffle roll won', 80, 80, rollArt(true), rx - 40 * (1 + 0.3 * come), ry - 40 * (1 + 0.3 * come), 1 + 0.3 * come, 3);
      ctx.restore();
    });
    // the one who gives the odds, on a crate, points at the first of them
    const point = xo(lin(said - 0.35, said + 0.05, t));
    const talk = lin(said - 0.5, said - 0.3, t) * (1 - lin(said + 0.6, said + 0.8, t));
    const shake = 0.5 * Math.sin((t - said) * 7) * lin(said + 0.4, said + 0.6, t) * (1 - lin(said + 1.3, said + 1.7, t));
    longShadow(ctx, left + 300, FLOOR + 30, 560, -0.42, 0.09, DUSK.ink, 0.5);
    form(ctx, rect(left + 170, FLOOR - 66, 260, 110), '#5a3c34', sh(left + 460, 0, left + 260, 0, '#d8a468', 0.8), sh(0, FLOOR + 60, 0, FLOOR - 10, DUSK.ink, 0.6));
    form(ctx, rect(left + 162, FLOOR - 78, 276, 18), '#7d5638', sh(0, FLOOR - 82, 0, FLOOR - 62, '#ffd9a0', 0.8));
    ai(ctx, who, left + 300, FLOOR - 74, 590, { t: t + unit, arms: 'hold', raise: 0.15 + 0.62 * point, talk, turn: 0.45 + shake * 0.6, l: 0.25, r: 1 });
    nameOf(ctx, who, left + 1290, 700, { size: 50, align: 'left', color: '#ffe9b8' });
    if (small) words(ctx, t, spoken(s.T, 'less than', undefined, s.a, { 0: 'LESS', 1: 'THAN' }), left + 1290, 338, { size: 92, color: P.cream });
    const num = lin(said + (small ? 0.3 : -0.1), said + (small ? 0.6 : 0.3), t);
    if (num > 0) { ctx.save(); ctx.beginPath(); ctx.rect(left + 1270, 330, 420, 330); ctx.clip(); type(ctx, big, left + 1282, 610 + 300 * (1 - xo(num)), { size: 300, color: P.g1 }); ctx.restore(); }
  });
  // you come close, and closer
  const lean = settle(s.r('7.04') - 0.25, s.w('that again') + 0.1, t);
  if (lean > 0) personS(ctx, mix(NOSE.x - 760, NOSE.x, lean) + 16 * Math.sin(t * 1.1), 1690, NOSE.h, { t, look: WHO.you.look, bow: 0.26 * lean, nod: 0.12 + 0.12 * Math.sin((t - s.w('read that')) * 4), l: 0.12, r: 1, front: 1, shade: 0.8 });
}, (t, s) => [1010, 470, 1500, mix(0.42, 0.62, lin(s.r('7.04') - 0.2, s.b, t))]);
/** The third board on the screen */
export const boardOutline = oddsShot.on(rect(2 * UNIT + BOARD.x, BOARD.y, BOARD.w, BOARD.w));

// ── 7.05 to 7.07 · paid for, and nobody believes it ──
const CLIP_AT = { x: 610, y: 610, w: 800, rot: -0.075 };
const hallArt = () => ground('hall of the bill', 2300, 1300, [[1500, 500, 760, 1.2, 0.36], [700, 700, 620, 1, 0.26]], { seed: 705 });
const PLACES = [['claude', 1218, 948, 545], ['astra', 1404, 992, 580], ['gemini', 1592, 940, 540]];
const HAND = (c, u) => { // PAID FOR, written across the sheet
  c.save();
  c.beginPath();
  c.rect(-10, -230, 760 * u, 300);
  c.clip();
  type(c, 'PAID FOR', 0, 0, { size: 188, font: 'italic', color: TONE.pen });
  form(c, [[8, 34], [640, 22], [640, 30], [8, 44]], TONE.pen);
  c.restore();
};
export const paidShot = filmed(track((s) => [[s.a - 0.7, 850, 590, 1.13], [s.w('pay for') + 0.1, 880, 570, 1.08], [s.w('not one') - 0.1, 930, 560, 1.03, (u) => u], [s.w('What do they'), 990, 552, 0.99], [s.b + 0.7, 1060, 590, 1.12, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), -200, -110, 2300, 1300);
  form(ctx, rect(-200, 905, 2300, 320), '#122b33', sh(900, 895, 900, 1080, '#5f8f6c', 0.6));
  const starts = [s.w('not one'), s.w('of them'), s.w('believes')];
  const away = starts.map((from) => settle(from, from + 0.42, t));
  const gone = away.reduce((sum, one) => sum + one, 0) / 3;
  // the shadow of the bill on the floor, then the bill
  form(ctx, [[230, 1130], [1010, 1130], [860, 940], [160, 960]], rgba(DUSK.ink, 0.45));
  if (!paidShot.gone) clipboard(ctx, CLIP_AT.x, CLIP_AT.y, CLIP_AT.w, { rot: CLIP_AT.rot, bars: [0.9, 0.9], t, den: 1.5, shadow: 0 });
  placed(ctx, ...clipPoint(CLIP_AT, 170, 800), CLIP_AT.w / 1000, CLIP_AT.rot - 0.12, (c) => { const u = lin(s.w('how to') - 0.05, s.w('for it') + 0.15, t); if (u > 0) { c.save(); c.globalAlpha *= 0.94; form(c, rect(-40, -190, 760, 262), '#fff6dc', sh(-60, -220, 500, 100, '#ffffff', 0.5), sh(760, 120, 420, -60, '#c9a98a', 0.6)); c.restore(); HAND(c, u); } });
  [0, 1].forEach((i) => tick(ctx, ...clipPoint(CLIP_AT, [190, 480][i], 380), 90, lin(s.w('shown') + 0.2 + 0.2 * i, s.w('shown') + 0.5 + 0.2 * i, t), P.cream));
  glow(ctx, 640, 520, 760, P.g1, 0.22 * (1 - 0.8 * gone));
  // the three light it with their heads until they turn away
  PLACES.forEach(([who, x, y, h], i) => {
    const step = lin(starts[i] + 0.3, starts[2] + 2.1, t);
    const [px, py, ph] = [x + (50 + 42 * i) * step, y - 44 * step, h * (1 - 0.24 * step)];
    halo(ctx, px - 130, py - h * 0.72, 420, who === 'claude' ? '#e08a5c' : who === 'astra' ? '#cfe0ff' : '#6fa4ff', 0.34 * (1 - away[i]));
    longShadow(ctx, px, py + 4, h * 0.8, 0.55, 0.14, DUSK.ink, 0.5);
    const pose = { t: t + i * 2, away: away[i] > 0.5 ? 1 : 0, turn: -0.55 * (1 - away[i]), arms: away[i] > 0.5 ? 'pocket' : 'down', ph: step * 2.2, amp: 0.8 * Math.min(1, 6 * step, 6 * (1 - step)), on: 1 - 0.8 * lin(0.5, 1, away[i]), glow: 0, l: 1 - 0.7 * away[i], r: 0.3 };
    ctx.save();
    ctx.translate(px, py);
    ctx.scale((ph / h) * (1 - 0.42 * Math.sin(Math.PI * away[i])), (ph / h) * (1 - 0.03 * Math.sin(Math.PI * away[i]))); // a turn on the heel
    held(ctx, `turns ${who}`, t, h, (c) => ai(c, who, 0, 0, h, pose), 15);
    ctx.restore();
  });
  // you between the bill and them
  const alone = settle(s.w('What do they') - 0.35, s.w('What do they') + 0.4, t);
  const me = { x: 985, y: 1050, h: 620 };
  const turned = 0.8 * lin(starts[0], starts[2] + 0.4, t) - 1.5 * alone;
  if (alone > 0) {
    ctx.save();
    ctx.globalAlpha *= alone;
    form(ctx, [[1200, -120], [1330, -120], [me.x + 230, me.y - 8], [me.x - 210, me.y - 8]], null, sh(1250, -120, me.x, me.y + 200, rgba(P.c1, 1).replace(/[\d.]+\)$/, '1)'), 0));
    halo(ctx, me.x, me.y, 420, P.c1, 0.55, { flat: 0.26 });
    halo(ctx, me.x + 40, me.y - 420, 420, P.c1, 0.4);
    ctx.restore();
  }
  longShadow(ctx, me.x, me.y, me.h, -0.7, 0.12, DUSK.ink, 0.5);
  personF(ctx, me.x, me.y, me.h, { t, look: WHO.you.look, back: 1, away: 1 - 0.45 * lin(starts[0] + 0.2, starts[2] + 0.4, t) * lin(0.1, 0.8, Math.abs(turned)), turn: turned, l: 0.3 + 0.5 * alone, r: 0.8, shade: 0.7, nod: 0.05 + 0.15 * ring(t - starts[2], 1, 2) });
}, (t, s) => { const gone = lin(s.w('not one') + 0.2, s.w('believes') + 0.5, t); return [mix(960, 1010, gone), mix(500, 620, gone), mix(1450, 900, q4(lin(s.w('believes'), s.w('What do they') + 0.3, t))), mix(0.42, 0.86, gone)]; });
/** The clipboard on the screen */
export const clipOutline = paidShot.on([[10, 40], [990, 40], [990, 1290], [10, 1290]].map(([x, y]) => clipPoint(CLIP_AT, x, y)));
/** What the board is on its way to the bill: the sheet is pulled down over it like a blind */
export const boardToBill = (ctx, { x, y, w }, share, t) => {
  const wide = w * 1.02;
  const time = share < 0.5 ? (share / 8) ** 0.25 : 1 - ((1 - share) / 8) ** 0.25; // q4 taken back
  const down = s2(lin(0.06, 0.6, time));
  if (down <= 0) return;
  const [top, bottom] = [y - 0.72 * wide, mix(y - 0.72 * wide, y + 0.74 * wide, down)];
  ctx.save();
  ctx.beginPath();
  ctx.rect(x - wide, top, 2 * wide, bottom - top);
  ctx.clip();
  clipboard(ctx, x, y, wide, { rot: CLIP_AT.rot * share, bars: [0.9, 0.9], t, den: 1.5, shadow: 0 });
  ctx.restore();
  if (down < 1) form(ctx, (c) => { c.moveTo(x - wide * 0.5, bottom - 16); c.quadraticCurveTo(x, bottom - 4, x + wide * 0.5, bottom - 16); c.lineTo(x + wide * 0.5, bottom + 12); c.quadraticCurveTo(x, bottom + 34, x - wide * 0.5, bottom + 12); c.closePath(); }, '#fff6dc', sh(0, bottom + 34, 0, bottom - 12, '#8f7f9a', 0.7)); // its lower edge curls up
};
export const FULL = rect(0, 0, W, H);
