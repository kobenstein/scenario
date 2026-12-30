// From above: each of the three saws at its own board, and none sees the others (5.87). Out come three boards that are one and the same (5.88).
import { form, halo, lin, mix, P, q4, rgba, s2, sh, type, W, H } from '../../../../bausatz/index.mjs';
import { aiFigure, chances, figureOf, TONE } from './signs.mjs';
import { above, flatOn, lettered } from './s2_parts.mjs';
import { nightfall, settle } from './s4_parts.mjs';
import { INK, lit, turnInto } from './s5c_parts.mjs';

const CELLS = [{ who: 'claude', name: 'CLAUDE', x: -3.3 }, { who: 'astra', name: 'ASTRA', x: 0 }, { who: 'gemini', name: 'GEMINI', x: 3.3 }];
const BOARD = { w: 2.3, d: 0.5, h: 0.17, z: 0.62 };
const WOOD = ['#d79f38', '#b8782c', '#8a5422'];
const cam = (t, s) => {
  const on = lin(s.a - 0.7, s.b + 0.7, t);
  const out = settle(s.r('5.88') - 0.15, s.w('same') + 0.1, t);
  const close = settle(s.w('same') + 0.1, s.w('stupid') + 0.3, t);
  return above({ tilt: mix(mix(0.72, 0.86, on), 0.98, close), rot: mix(mix(-0.05, 0.03, on), 0.12 - 0.2 * on, close), k: Math.exp(mix(mix(Math.log(mix(176, 188, on)), Math.log(212), out), Math.log(mix(480, 590, on)), close)), at: [mix(mix(-0.5, 0.2, on), 0, out), mix(mix(0.1, 0.25, on), 1.9, out) + 0.75 * close], px: [960, mix(560, 520, close)] });
};
/** Where board i lies: on its trestles, then on its way out, then on the others */
const boardAt = (i, t, s) => {
  const go = s2(lin(s.r('5.88') - 0.12 + 0.08 * i, s.w('back') + 0.35 + 0.08 * i, t));
  const meet = q4(lin(s.w('with') + 0.05 + 0.05 * i, s.w('repair') + 0.05, t));
  const { x } = CELLS[i];
  return { x: mix(x, 0, meet), y: mix(0.62, 2.55, go), z: mix(BOARD.z, 0.02 + meet * [0.02, BOARD.h + 0.02, 2 * BOARD.h + 0.02][i] + 0.5 * Math.sin(Math.PI * meet) * i * 0.3, go) };
};
const plank = (ctx, S, { x, y, z }, notch) => {
  const [l, w] = [x - BOARD.w / 2, BOARD.w];
  const [[ax, ay], [bx, by]] = [S.p(l, y - BOARD.d / 2, z + BOARD.h), S.p(l, y + BOARD.d / 2, z + BOARD.h)];
  S.box(ctx, [l, y - BOARD.d / 2, z], [w, BOARD.d, BOARD.h], WOOD, sh(ax - 40, ay - 30, mix(ax, bx, 0.6) + 200, by + 20, '#fbdc84', 0.9));
  S.floor(ctx, z + BOARD.h + 0.001, (c) => { // its grain, the same on each of them
    c.strokeStyle = rgba('#7a4a22', 0.55); c.lineWidth = 0.014;
    for (const [dy, bend] of [[-0.14, 0.03], [0.02, -0.04], [0.15, 0.02]]) { c.beginPath(); c.moveTo(l + 0.05, y + dy); c.bezierCurveTo(l + 0.7, y + dy + bend, l + 1.5, y + dy - bend, l + w - 0.05, y + dy + bend); c.stroke(); }
    c.beginPath(); c.ellipse(l + 1.55, y - 0.03, 0.13, 0.05, 0, 0, 7); c.stroke();
    if (notch > 0) for (const at of [0.42, 1.88]) { c.strokeStyle = rgba('#5a3413', 0.9 * notch); c.lineWidth = 0.03; c.beginPath(); c.moveTo(l + at, y - BOARD.d / 2); c.lineTo(l + at, y + BOARD.d / 2); c.stroke(); }
  });
};
export const sawShot = (ctx, t, s) => {
  const S = cam(t, s);
  ctx.drawImage(lit('cells', W, H, [[960, 500, 480, 1.7, 0.66]], { stops: [[0, '#0b1033'], [0.35, '#1b2462'], [0.7, '#4a4a86'], [1, '#c79a72']], seed: 871 }), 0, 0, W, H);
  S.floor(ctx, 0, (c) => { c.strokeStyle = rgba(INK, 0.35); c.lineWidth = 0.02; c.beginPath(); for (let i = -14; i < 15; i++) { c.moveTo(-8, i * 0.6); c.lineTo(8, i * 0.6); } c.stroke(); });
  const v = chances(872, 180);
  const away = settle(s.r('5.88') + 0.2, s.w('same') + 0.3, t);
  const cut = lin(s.a - 0.4, s.w('alone') + 0.05, t);
  const strokes = Math.sin((t - s.a) * 9.5);
  for (const [i, cell] of CELLS.entries()) {
    const [lx, ly] = S.p(cell.x, 0.55, 0.4);
    halo(ctx, lx, ly, 1.7 * S.k, P.amber, 0.55 * (1 - 0.4 * away), { flat: 0.7 });
    S.floor(ctx, 0.002, (c) => lettered(c, cell.x, 1.65, (q) => type(q, cell.name, 0, 0, { size: 34, align: 'center', color: P.cream, a: 0.9 * (1 - away) })));
    // the wall on its left
    if (i > 0) wall(ctx, S, cell.x - 1.65);
    // whoever saws, behind the board
    const [fx, fy] = S.p(cell.x + 0.42, -0.12, 0);
    form(ctx, flatOn(S, [[cell.x + 0.05, -0.25], [cell.x + 0.8, -0.25], [cell.x + 1.05, 0.1], [cell.x - 0.1, 0.1]]), rgba(INK, 0.35));
    const busy = 1 - lin(s.w('alone') + 0.05, s.w('alone') + 0.2, t);
    aiFigure(ctx, fx, fy, 1.95 * S.k, { who: figureOf(cell.who), t: t + i, arms: 'hold', raise: 0.02, lean: 16 * strokes * busy * (i === 1 ? -1 : 1), nod: -0.35, tilt: 0.03 * strokes * busy, turn: 0.2, glow: 0.6, thing: busy > 0 ? saw : null });
    // trestles, the board, sawdust
    for (const dx of [-0.75, 0.72]) for (const dy of [-0.18, 0.18]) { const [a, b] = [S.p(cell.x + dx, 0.62 + dy, BOARD.z), S.p(cell.x + dx + 0.06 * Math.sign(dx), 0.62 + dy * 1.7, 0)]; ctx.strokeStyle = '#4a2c3a'; ctx.lineWidth = 0.055 * S.k; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); }
    for (let n = 0; n < 26; n++) { const age = ((t * 1.3 + v[n + i * 30]) % 1); if (busy <= 0) break; const [px, py] = S.p(cell.x + 0.96 + 0.28 * (v[n + 90] - 0.5) * (1 + age), 0.9 + 0.3 * v[n + 60], Math.max(0, 0.6 - 1.2 * age * age)); form(ctx, (c) => c.arc(px, py, 2.6 + 2 * v[n], 0, 7), rgba('#ffe0a0', 0.8 * busy * (1 - age * 0.5))); }
    form(ctx, (c) => { const [px, py] = S.p(cell.x + 0.96, 1.02, 0); c.ellipse(px, py, 0.3 * S.k * cut, 0.12 * S.k * cut, 0, 0, 7); }, '#d9a860', sh(0, S.p(0, 0.9)[1] - 10, 0, S.p(0, 1.15)[1], '#fff0c0', 0.7));
  }
  // the boards come after all walls, so they can leave
  for (const i of CELLS.keys()) {
    const mine = boardAt(i, t, s);
    if (mine.y > 1) form(ctx, flatOn(S, [[mine.x - 1.15, mine.y - 0.2], [mine.x + 1.2, mine.y - 0.2], [mine.x + 1.3, mine.y + 0.42], [mine.x - 1.05, mine.y + 0.42]]), rgba(INK, 0.4));
    plank(ctx, S, mine, settle(s.a, s.w('fixed'), t));
    const off = lin(s.w('alone') + 0.02 + 0.05 * i, s.w('alone') + 0.4 + 0.05 * i, t); // the end that is sawn off
    const drop = Math.max(0, 0.62 - 1.4 * off * off * 2);
    if (mine.y < 1.6) S.box(ctx, [CELLS[i].x + BOARD.w / 2 + 0.03 * Math.min(1, cut * 3) + 0.1 * off, 0.62 - BOARD.d / 2 + 0.1 * off, drop], [0.42, BOARD.d, BOARD.h], WOOD);
  }
  // all their edges lie on one line
  const same = lin(s.w('stupid') - 0.1, s.w('simple') + 0.3, t);
  if (same > 0 && same < 1) { const [x, y] = S.p(mix(-1.3, 1.3, same), 2.55, 0.36); halo(ctx, x, y, 200, P.g0, 0.9 * Math.sin(Math.PI * same), { flat: 0.6 }); }
  nightfall(ctx, 960, 520, 1350, 0.6, INK);
};
/** A handsaw, origin in the hand */
const saw = (c) => { form(c, [[-30, 26], [-300, 176], [-318, 146], [-66, -40]], TONE.steel[0], sh(-60, -30, -110, 120, '#ffffff', 0.7)); form(c, (q) => q.roundRect(-50, -50, 82, 92, 24), '#8a5a34', sh(-60, -60, 10, 10, '#ffd9a0', 0.8)); form(c, (q) => q.ellipse(-8, -4, 17, 25, 0, 0, 7), '#2a2146'); };
const wall = (ctx, S, x) => S.box(ctx, [x - 0.07, -2.4, 0], [0.14, 4.1, 1.25], ['#8ba0e8', '#33407e', '#232e6c']);
/** The notes are the boards */
export const notesToBoards = (notes) => turnInto({
  from: notes, lead: 0.5, dur: 1.15, fit: 'w', fade: [0.12, 0.85],
  to: (t, s) => { const S = cam(t, s); return CELLS.map(({ x }) => { const [l, r, z] = [x - BOARD.w / 2, x + BOARD.w / 2, BOARD.z + BOARD.h]; return [S.p(l, 0.62 - BOARD.d / 2, z), S.p(r, 0.62 - BOARD.d / 2, z), S.p(r, 0.62 + BOARD.d / 2, z), S.p(l, 0.62 + BOARD.d / 2, z)]; }); },
  paint: (ctx, outline, i, share) => { const [[x0, y0], , [x1, y1]] = outline; form(ctx, outline, share < 0.5 ? TONE.paper[0] : WOOD[0], sh(x0 - 20, y0 - 20, mix(x0, x1, 0.6), y1, share < 0.5 ? '#fff8e4' : '#fbdc84', 0.9), sh(x0, y0, x1, y1, '#d79f38', Math.min(1, share * 2) * (share < 0.5 ? 1 : 0))); },
});
/** The pile on the screen */
export const pileAt = (t, s) => { const S = cam(t, s); const z = 0.02 + 3 * BOARD.h + 0.02; return [[S.p(-1.15, 2.3, z), S.p(1.15, 2.3, z), S.p(1.15, 2.8, z), S.p(-1.15, 2.8, z)]]; };
